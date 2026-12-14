
import { evenementsFactices } from "./donnees-factices";
import type { EvenementCatalogue } from "./types";

export async function listerEvenements(): Promise<EvenementCatalogue[]> {
  return [...evenementsFactices].sort((a, b) => a.dateDebut.getTime() - b.dateDebut.getTime());
}

export async function trouverEvenement(id: string): Promise<EvenementCatalogue | null> {
  return evenementsFactices.find((e) => e.id === id) ?? null;
}
