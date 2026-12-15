import { prisma } from "./prisma";
import { utilisateurCourant } from "./utilisateur";
import type { Recapitulatif, StatutCommande } from "./types";

export type CommandeRetour = {
  id: string;
  statut: StatutCommande;
  stripeSessionId: string;
  reserveJusqua: Date;
  recap: Recapitulatif;
};

async function lireCommande(
  filtre: { id: string } | { stripeSessionId: string }
): Promise<CommandeRetour | null> {
  const utilisateur = await utilisateurCourant();

  const commande = await prisma.order.findFirst({
    where: {
      ...filtre,
      userId: utilisateur.id,
    },
    include: {
      items: {
        include: { event: true },
      },
    },
  });

  if (!commande) return null;

  return {
    id: commande.id,
    statut: commande.status,
    stripeSessionId: commande.stripeSessionId ?? "",
    reserveJusqua: commande.expiresAt,
    recap: {
      lignes: commande.items.map((item) => ({
        eventId: item.eventId,
        titre: item.eventTitle,
        unitPriceCents: item.unitPriceCents,
        quantity: item.quantity,
        lineTotalCents: item.unitPriceCents * item.quantity,
        placesRestantes: item.event.placesRestantes,
      })),
      subtotalCents: commande.subtotalCents,
      feesCents: commande.feesCents,
      tpsCents: commande.tpsCents,
      tvqCents: commande.tvqCents,
      totalCents: commande.totalCents,
    },
  };
}

export async function trouverCommandeParSession(
  stripeSessionId: string
): Promise<CommandeRetour | null> {
  return lireCommande({ stripeSessionId });
}

export async function trouverCommande(
  id: string
): Promise<CommandeRetour | null> {
  return lireCommande({ id });
}

export function reservationEstActive(
  commande: CommandeRetour
): boolean {
  return (
    commande.statut === "PENDING" &&
    commande.reserveJusqua.getTime() > Date.now()
  );
}