import { calculerRecapitulatif } from "./recapitulatif";
import type { LignePanier, Recapitulatif, StatutCommande } from "./types";

export type CommandeRetour = {
  id: string;
  statut: StatutCommande;
  stripeSessionId: string;
  reserveJusqua: Date;
  recap: Recapitulatif;
};

const MINUTE = 60_000;

function ligne(eventId: string, titre: string, unitPriceCents: number, quantity: number): LignePanier {
  return { eventId, titre, unitPriceCents, quantity, lineTotalCents: unitPriceCents * quantity, placesRestantes: 0 };
}

function commandeDemo(id: string, statut: StatutCommande, reserveDans: number): CommandeRetour {
  return {
    id,
    statut,
    stripeSessionId: `cs_test_${id}`,
    reserveJusqua: new Date(Date.now() + reserveDans * MINUTE),
    recap: calculerRecapitulatif([ligne("ev1", "Gala de boxe amateur", 4500, 2), ligne("ev2", "Tournoi de jiu-jitsu", 1500, 1)]),
  };
}

const globale = globalThis as typeof globalThis & { commandesRetourFactices?: CommandeRetour[] };
const commandes = (globale.commandesRetourFactices ??= [
  commandeDemo("demo_attente", "PENDING", 30),
  commandeDemo("demo_payee", "PAID", -5),
  commandeDemo("demo_expiree", "CANCELED", -40),
]);

export async function trouverCommandeParSession(stripeSessionId: string): Promise<CommandeRetour | null> {
  return commandes.find((c) => c.stripeSessionId === stripeSessionId) ?? null;
}

export async function trouverCommande(id: string): Promise<CommandeRetour | null> {
  return commandes.find((c) => c.id === id) ?? null;
}

export function reservationEstActive(commande: CommandeRetour): boolean {
  return commande.statut === "PENDING" && commande.reserveJusqua.getTime() > Date.now();
}
