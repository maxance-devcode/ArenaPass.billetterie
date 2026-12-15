import { prisma } from "./prisma";
import type { EvenementCatalogue } from "./types";

export async function listerEvenements(): Promise<EvenementCatalogue[]> {
  return prisma.event.findMany({
    orderBy: {
      dateDebut: "asc",
    },
  });
}

export async function trouverEvenement(
  id: string
): Promise<EvenementCatalogue | null> {
  return prisma.event.findUnique({
    where: { id },
  });
}