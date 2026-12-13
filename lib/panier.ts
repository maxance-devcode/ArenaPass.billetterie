import { trouverEvenement } from "./catalogue";
import type { LignePanier } from "./types";
import { QUANTITE_MAX } from "./validation/panier";

export class PanierError extends Error {}

const globale = globalThis as typeof globalThis & { panierFactice?: Map<string, number> };
const panier = (globale.panierFactice ??= new Map<string, number>());

export async function lirePanier(): Promise<LignePanier[]> {
  const lignes: LignePanier[] = [];
  for (const [eventId, quantity] of panier) {
    const evenement = await trouverEvenement(eventId);
    if (!evenement) continue;
    lignes.push({
      eventId,
      titre: evenement.titre,
      unitPriceCents: evenement.prixCents,
      quantity,
      lineTotalCents: evenement.prixCents * quantity,
      placesRestantes: evenement.placesRestantes,
    });
  }
  return lignes;
}

async function limiteBillets(eventId: string): Promise<number> {
  const evenement = await trouverEvenement(eventId);
  if (!evenement) throw new PanierError("Cet événement n'existe plus");
  if (evenement.placesRestantes <= 0) throw new PanierError("Cet événement est complet");
  return Math.min(QUANTITE_MAX, evenement.placesRestantes);
}

export async function ajouterAuPanier(eventId: string, quantity: number): Promise<void> {
  const limite = await limiteBillets(eventId);
  const dejaAjoutes = panier.get(eventId) ?? 0;
  if (dejaAjoutes + quantity > limite) {
    const dejaDansLePanier = dejaAjoutes > 0 ? `, dont ${dejaAjoutes} déjà dans votre panier` : "";
    throw new PanierError(`Maximum ${limite} billets pour cet événement${dejaDansLePanier}`);
  }
  panier.set(eventId, dejaAjoutes + quantity);
}

export async function modifierQuantite(eventId: string, quantity: number): Promise<void> {
  if (!panier.has(eventId)) throw new PanierError("Cet événement n'est pas dans votre panier");
  const limite = await limiteBillets(eventId);
  if (quantity > limite) throw new PanierError(`Maximum ${limite} billets pour cet événement`);
  panier.set(eventId, quantity);
}

export async function retirerDuPanier(eventId: string): Promise<void> {
  panier.delete(eventId);
}

export function viderPanier(): void {
  panier.clear();
}
