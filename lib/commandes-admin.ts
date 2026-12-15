import { prisma } from "./prisma";
import { estAdmin } from "./utilisateur";
import type { CommandeAdmin, StatutCommande } from "./types";

export async function listerCommandes(): Promise<CommandeAdmin[]> {
  if (!(await estAdmin())) {
    throw new Error("Accès réservé aux administrateurs");
  }

  const commandes = await prisma.order.findMany({
    include: {
      user: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return commandes.map((commande) => ({
    id: commande.id,
    email: commande.user.email,
    status: commande.status,
    totalCents: commande.totalCents,
    createdAt: commande.createdAt,
  }));
}

export type ResumeCommandes = {
  parStatut: Record<StatutCommande, number>;
  revenuPayeCents: number;
};

export function resumerCommandes(
  liste: CommandeAdmin[]
): ResumeCommandes {
  const parStatut: Record<StatutCommande, number> = {
    PENDING: 0,
    PAID: 0,
    CANCELED: 0,
    REFUNDED: 0,
  };

  let revenuPayeCents = 0;

  for (const commande of liste) {
    parStatut[commande.status] += 1;

    if (commande.status === "PAID") {
      revenuPayeCents += commande.totalCents;
    }
  }

  return { parStatut, revenuPayeCents };
}