import Stripe from "stripe";
import { Prisma, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const cle = process.env.STRIPE_SECRET_KEY;

  if (!cle || !cle.startsWith("sk_test_")) {
    throw new Error("Clé Stripe de test manquante");
  }

  const stripe = new Stripe(cle, {
    apiVersion: "2026-11-18.endive",
  });

  const commandes = await prisma.order.findMany({
    where: {
      status: "PENDING",
      expiresAt: {
        lte: new Date(),
      },
    },
    include: {
      items: true,
    },
  });

  console.log(`${commandes.length} commande(s) expirée(s)`);

  for (const commande of commandes) {
    try {
      let session: Stripe.Checkout.Session | null = null;

      if (commande.stripeSessionId) {
        session = await stripe.checkout.sessions.retrieve(
          commande.stripeSessionId
        );
      } else {
        // Marge de sécurité pour les requêtes Stripe en cours
        if (
          Date.now() - commande.expiresAt.getTime() <
          5 * 60_000
        ) {
          continue;
        }

        // Rechercher une éventuelle session non enregistrée
        const sessions: Stripe.Checkout.Session[] = [];

        for await (const candidate of stripe.checkout.sessions.list({
          created: {
            gte:
              Math.floor(commande.createdAt.getTime() / 1000) -
              60,
          },
          limit: 100,
        })) {
          if (candidate.metadata?.orderId === commande.id) {
            sessions.push(candidate);
          }
        }

        if (sessions.length > 1) {
          console.warn(
            `Plusieurs sessions détectées : ${commande.id}`
          );
          continue;
        }

        session = sessions[0] ?? null;
      }

      if (session) {
        if (
          session.metadata?.orderId !== commande.id ||
          session.amount_total !== commande.totalCents ||
          session.currency !== "cad" ||
          session.livemode
        ) {
          console.warn(`Session incohérente : ${commande.id}`);
          continue;
        }

        // Ne jamais annuler une commande payée
        // ou dont le paiement pourrait être en cours
        if (
          session.payment_status !== "unpaid" ||
          session.status === "complete"
        ) {
          console.warn(
            `Commande à vérifier manuellement : ${commande.id}`
          );
          continue;
        }

        if (session.status === "open") {
          session = await stripe.checkout.sessions.expire(
            session.id
          );
        }

        if (
          session.status !== "expired" ||
          session.payment_status !== "unpaid"
        ) {
          continue;
        }
      }

      // Annuler et restituer les places dans une transaction
      const annulee = await prisma.$transaction(
        async (tx) => {
          const resultat = await tx.order.updateMany({
            where: {
              id: commande.id,
              status: "PENDING",
              stripeSessionId: commande.stripeSessionId,
              expiresAt: {
                lte: new Date(),
              },
            },
            data: {
              status: "CANCELED",
            },
          });

          if (resultat.count !== 1) {
            return false;
          }

          for (const item of commande.items) {
            await tx.event.update({
              where: {
                id: item.eventId,
              },
              data: {
                placesRestantes: {
                  increment: item.quantity,
                },
              },
            });
          }

          return true;
        },
        {
          isolationLevel:
            Prisma.TransactionIsolationLevel.Serializable,
        }
      );

      if (annulee) {
        console.log(`Commande annulée : ${commande.id}`);
      } else {
        console.log(`Commande déjà traitée : ${commande.id}`);
      }
    } catch (erreur) {
      console.error(
        `Erreur pour la commande ${commande.id}`,
        erreur
      );

      process.exitCode = 1;
    }
  }

  console.log("Vérification terminée.");
}

main()
  .catch((erreur) => {
    console.error(erreur);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });