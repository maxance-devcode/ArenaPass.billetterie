import { randomUUID } from "node:crypto";
import { Prisma } from "@prisma/client";
import type Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { obtenirStripe } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!secret) {
    return new Response("Webhook non configure", {
      status: 500,
    });
  }

  if (!signature) {
    return new Response("Signature manquante", {
      status: 400,
    });
  }

  const stripe = obtenirStripe();
  const body = await request.text();

  let event: Stripe.Event;

  // Vérifier la signature Stripe
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      secret
    );
  } catch {
    return new Response("Signature invalide", {
      status: 400,
    });
  }

  if (event.livemode) {
    return new Response("Mode production interdit", {
      status: 400,
    });
  }

  const paiementReussi =
    event.type === "checkout.session.completed" ||
    event.type === "checkout.session.async_payment_succeeded";

  const paiementAnnule =
    event.type === "checkout.session.expired" ||
    event.type === "checkout.session.async_payment_failed";

  if (!paiementReussi && !paiementAnnule) {
    return Response.json({ received: true });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  if (paiementReussi && session.payment_status !== "paid") {
    return Response.json({ received: true });
  }

  if (paiementAnnule && session.payment_status === "paid") {
    return new Response("Statut de paiement incoherent", {
      status: 400,
    });
  }

  const commandeId = session.metadata?.orderId;

  if (!commandeId) {
    return Response.json({ received: true });
  }

  try {
    await prisma.$transaction(
      async (tx) => {
        // Vérifier si cet événement a déjà été traité
        const dejaTraite = await tx.webhookEvent.findUnique({
          where: { id: event.id },
        });

        if (dejaTraite) return;

        const commande = await tx.order.findUnique({
          where: { id: commandeId },
          include: { items: true },
        });

        if (!commande) {
          throw new Error("Commande introuvable");
        }

        // Vérifier la session, le montant et la devise
        if (
          commande.stripeSessionId !== session.id ||
          commande.totalCents !== session.amount_total ||
          session.currency !== "cad"
        ) {
          throw new Error("Session Stripe incoherente");
        }

        if (paiementReussi) {
          if (commande.status === "PENDING") {
            const paymentIntentId =
              typeof session.payment_intent === "string"
                ? session.payment_intent
                : session.payment_intent?.id;

            if (!paymentIntentId) {
              throw new Error("Identifiant de paiement manquant");
            }

            const resultat = await tx.order.updateMany({
              where: {
                id: commande.id,
                status: "PENDING",
              },
              data: {
                status: "PAID",
                stripePaymentIntentId: paymentIntentId,
              },
            });

            if (resultat.count !== 1) {
              throw new Error("Conflit de paiement");
            }

            // Générer les billets avec un code unique
            for (const item of commande.items) {
              await tx.ticket.createMany({
                data: Array.from(
                  { length: item.quantity },
                  () => ({
                    orderItemId: item.id,
                    qrCode: randomUUID(),
                    status: "VALID",
                  })
                ),
              });
            }
          } else if (commande.status !== "PAID") {
            throw new Error("Statut de commande incompatible");
          }
        }

        // Annuler une commande expirée ou échouée
        if (paiementAnnule && commande.status === "PENDING") {
          const resultat = await tx.order.updateMany({
            where: {
              id: commande.id,
              status: "PENDING",
            },
            data: {
              status: "CANCELED",
            },
          });

          if (resultat.count !== 1) {
            throw new Error("Conflit d'annulation");
          }

          // Restituer les places réservées
          for (const item of commande.items) {
            await tx.event.update({
              where: { id: item.eventId },
              data: {
                placesRestantes: {
                  increment: item.quantity,
                },
              },
            });
          }
        }

        // Enregistrer l'événement pour empêcher les doublons
        await tx.webhookEvent.create({
          data: {
            id: event.id,
            type: event.type,
          },
        });
      },
      {
        isolationLevel:
          Prisma.TransactionIsolationLevel.Serializable,
        maxWait: 10000,
        timeout: 15000,
      }
    );

    console.log("Webhook Stripe traite :", event.type);

    return Response.json({ received: true });
  } catch (erreur) {
    console.error("Erreur webhook Stripe :", erreur);

    return new Response("Erreur de traitement", {
      status: 500,
    });
  }
}