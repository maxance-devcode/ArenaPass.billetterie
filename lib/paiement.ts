import "server-only";
import Stripe from "stripe";
import { prisma } from "./prisma";
import { obtenirStripe } from "./stripe";
import { utilisateurCourant } from "./utilisateur";

export class PaiementError extends Error {}

export async function creerSessionPaiement(
  commandeId: string
): Promise<string> {
  const utilisateur = await utilisateurCourant();
  const stripe = obtenirStripe();

  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!appUrl) {
    throw new PaiementError("URL de l'application manquante");
  }

  const commande = await prisma.order.findFirst({
    where: {
      id: commandeId,
      userId: utilisateur.id,
      status: "PENDING",
    },
    include: {
      items: true,
    },
  });

  if (!commande || commande.expiresAt <= new Date()) {
    throw new PaiementError(
      "Commande introuvable ou expirée"
    );
  }

  // Réutiliser une session existante
  if (commande.stripeSessionId) {
    const session = await stripe.checkout.sessions.retrieve(
      commande.stripeSessionId
    );

    if (session.status === "open" && session.url) {
      return session.url;
    }

    throw new PaiementError("Cette session n'est plus disponible");
  }

  // Préparer les billets pour Stripe
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] =
    commande.items.map((item) => ({
      price_data: {
        currency: "cad",
        product_data: {
          name: item.eventTitle,
        },
        unit_amount: item.unitPriceCents,
      },
      quantity: item.quantity,
    }));

  // Ajouter les frais et les taxes
  const supplements = [
    { nom: "Frais de service", montant: commande.feesCents },
    { nom: "TPS", montant: commande.tpsCents },
    { nom: "TVQ", montant: commande.tvqCents },
  ];

  for (const supplement of supplements) {
    if (supplement.montant > 0) {
      lineItems.push({
        price_data: {
          currency: "cad",
          product_data: {
            name: supplement.nom,
          },
          unit_amount: supplement.montant,
        },
        quantity: 1,
      });
    }
  }

  // Vérifier la cohérence du montant
  const totalStripe = lineItems.reduce(
    (total, item) =>
      total +
      (item.price_data?.unit_amount ?? 0) *
        (item.quantity ?? 1),
    0
  );

  if (totalStripe !== commande.totalCents) {
    throw new PaiementError("Montant de commande incohérent");
  }

  // Créer la session Stripe Checkout
  const session = await stripe.checkout.sessions.create(
    {
      mode: "payment",
      line_items: lineItems,

      client_reference_id: commande.id,

      metadata: {
        orderId: commande.id,
      },

      success_url:
        `${appUrl}/paiement/succes?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url:
        `${appUrl}/paiement/annule?commande=${commande.id}`,

      expires_at:
        Math.ceil(commande.createdAt.getTime() / 1000) + 1860,

      allow_promotion_codes: false,
    },
    {
      idempotencyKey: `checkout-${commande.id}`,
    }
  );

  // Enregistrer la session dans PostgreSQL
  await prisma.order.update({
    where: { id: commande.id },
    data: {
      stripeSessionId: session.id,
      expiresAt: new Date(session.expires_at * 1000),
    },
  });

  // Vérifier la session Stripe
  if (
    !session.url ||
    session.amount_total !== commande.totalCents ||
    session.currency !== "cad"
  ) {
    throw new PaiementError("Session Stripe invalide");
  }

  return session.url;
}