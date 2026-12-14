import type { CommandeAdmin, StatutCommande } from "./types";

const commandes: CommandeAdmin[] = [
  { id: "cmd_1006", email: "client6@exemple.ca", status: "PENDING", totalCents: 7450, createdAt: new Date("2026-12-13T21:40:00Z") },
  { id: "cmd_1005", email: "client5@exemple.ca", status: "PAID", totalCents: 16505, createdAt: new Date("2026-12-13T18:05:00Z") },
  { id: "cmd_1004", email: "client4@exemple.ca", status: "PAID", totalCents: 12952, createdAt: new Date("2026-12-12T15:20:00Z") },
  { id: "cmd_1003", email: "client3@exemple.ca", status: "CANCELED", totalCents: 5501, createdAt: new Date("2026-12-12T11:02:00Z") },
  { id: "cmd_1002", email: "client2@exemple.ca", status: "REFUNDED", totalCents: 3133, createdAt: new Date("2026-12-10T19:45:00Z") },
  { id: "cmd_1001", email: "client1@exemple.ca", status: "PAID", totalCents: 11423, createdAt: new Date("2026-12-09T14:30:00Z") },
];

export async function listerCommandes(): Promise<CommandeAdmin[]> {
  return commandes;
}

export type ResumeCommandes = {
  parStatut: Record<StatutCommande, number>;
  revenuPayeCents: number;
};

export function resumerCommandes(liste: CommandeAdmin[]): ResumeCommandes {
  const parStatut: Record<StatutCommande, number> = { PENDING: 0, PAID: 0, CANCELED: 0, REFUNDED: 0 };
  let revenuPayeCents = 0;
  for (const commande of liste) {
    parStatut[commande.status] += 1;
    if (commande.status === "PAID") revenuPayeCents += commande.totalCents;
  }
  return { parStatut, revenuPayeCents };
}
