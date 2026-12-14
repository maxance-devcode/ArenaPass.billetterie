import { Prisma } from "@prisma/client";
import { prisma } from "./prisma";
import { utilisateurCourant } from "./utilisateur";
import { calculerRecapitulatif } from "./recapitulatif";
import { QUANTITE_MAX } from "./validation/panier";

export class CommandeError extends Error {}

const RESERVATION_MINUTES = 30;

export async function creerCommandeDepuisPanier() {
  const utilisateur = await utilisateurCourant();

  return creerCommandePourUtilisateur(utilisateur.id);
}

export async function creerCommandePourUtilisateur(userId: string) {
  for (let tentative = 0; tentative < 5; tentative++) {
    try {
      return await prisma.$transaction(
        async (tx) => {
          const panier = await tx.cart.findUnique({
            where: { userId },
            include: {
              items: {
                include: { event: true },
                orderBy: { eventId: "asc" },
              },
            },
          });

          if (!panier || panier.items.length === 0) {
            throw new CommandeError("Votre panier est vide");
          }

          const lignes = panier.items.map((article) => ({
            eventId: article.eventId,
            titre: article.event.titre,
            unitPriceCents: article.event.prixCents,
            quantity: article.quantity,
            lineTotalCents:
              article.event.prixCents * article.quantity,
            placesRestantes: article.event.placesRestantes,
          }));

          const recap = calculerRecapitulatif(lignes);

          // Réserver les places disponibles
          for (const article of panier.items) {
            if (
              article.quantity < 1 ||
              article.quantity > QUANTITE_MAX
            ) {
              throw new CommandeError("Quantité invalide");
            }

            const resultat = await tx.event.updateMany({
              where: {
                id: article.eventId,
                placesRestantes: {
                  gte: article.quantity,
                },
              },
              data: {
                placesRestantes: {
                  decrement: article.quantity,
                },
              },
            });

            if (resultat.count !== 1) {
              throw new CommandeError(
                `Places insuffisantes pour ${article.event.titre}`
              );
            }
          }

          // Créer la commande
          const commande = await tx.order.create({
            data: {
              userId,
              status: "PENDING",
              subtotalCents: recap.subtotalCents,
              feesCents: recap.feesCents,
              tpsCents: recap.tpsCents,
              tvqCents: recap.tvqCents,
              totalCents: recap.totalCents,

              expiresAt: new Date(
                Date.now() + RESERVATION_MINUTES * 60_000
              ),

              items: {
                create: lignes.map((ligne) => ({
                  eventId: ligne.eventId,
                  eventTitle: ligne.titre,
                  unitPriceCents: ligne.unitPriceCents,
                  quantity: ligne.quantity,
                })),
              },
            },
            include: {
              items: true,
            },
          });

          // Vider le panier après création de la commande
          await tx.cartItem.deleteMany({
            where: { cartId: panier.id },
          });

          return commande;
        },
        {
          isolationLevel:
            Prisma.TransactionIsolationLevel.Serializable,
          maxWait: 10000,
          timeout: 15000,
        }
      );
    } catch (erreur) {
      if (
        erreur instanceof Prisma.PrismaClientKnownRequestError &&
        erreur.code === "P2034"
      ) {
        if (tentative < 4) continue;

        throw new CommandeError(
          "La réservation est très sollicitée. Réessayez."
        );
      }

      throw erreur;
    }
  }

  throw new CommandeError("Impossible de créer la commande");
}