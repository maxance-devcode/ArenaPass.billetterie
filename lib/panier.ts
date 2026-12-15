import { prisma } from "./prisma";
import { utilisateurCourant } from "./utilisateur";
import { trouverEvenement } from "./catalogue";
import type { LignePanier } from "./types";
import { QUANTITE_MAX } from "./validation/panier";

export class PanierError extends Error {}

async function obtenirPanier() {
  const utilisateur = await utilisateurCourant();

  return prisma.cart.upsert({
    where: { userId: utilisateur.id },
    update: {},
    create: {
      userId: utilisateur.id,
    },
  });
}

export async function lirePanier(): Promise<LignePanier[]> {
  const panier = await obtenirPanier();

  const articles = await prisma.cartItem.findMany({
    where: { cartId: panier.id },
    include: { event: true },
  });

  return articles.map((article) => ({
    eventId: article.eventId,
    titre: article.event.titre,
    unitPriceCents: article.event.prixCents,
    quantity: article.quantity,
    lineTotalCents: article.event.prixCents * article.quantity,
    placesRestantes: article.event.placesRestantes,
  }));
}

async function limiteBillets(eventId: string): Promise<number> {
  const evenement = await trouverEvenement(eventId);

  if (!evenement) {
    throw new PanierError("Cet événement n'existe plus");
  }

  if (evenement.placesRestantes <= 0) {
    throw new PanierError("Cet événement est complet");
  }

  return Math.min(QUANTITE_MAX, evenement.placesRestantes);
}

function verifierQuantite(quantity: number): void {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new PanierError("Quantité invalide");
  }
}

export async function ajouterAuPanier(
  eventId: string,
  quantity: number
): Promise<void> {
  verifierQuantite(quantity);

  const panier = await obtenirPanier();
  const limite = await limiteBillets(eventId);

  const article = await prisma.cartItem.findUnique({
    where: {
      cartId_eventId: {
        cartId: panier.id,
        eventId,
      },
    },
  });

  const nouvelleQuantite = (article?.quantity ?? 0) + quantity;

  if (nouvelleQuantite > limite) {
    throw new PanierError(`Maximum ${limite} billets pour cet événement`);
  }

  await prisma.cartItem.upsert({
    where: {
      cartId_eventId: {
        cartId: panier.id,
        eventId,
      },
    },
    update: {
      quantity: nouvelleQuantite,
    },
    create: {
      cartId: panier.id,
      eventId,
      quantity,
    },
  });
}

export async function modifierQuantite(
  eventId: string,
  quantity: number
): Promise<void> {
  verifierQuantite(quantity);

  const panier = await obtenirPanier();
  const limite = await limiteBillets(eventId);

  if (quantity > limite) {
    throw new PanierError(`Maximum ${limite} billets pour cet événement`);
  }

  const resultat = await prisma.cartItem.updateMany({
    where: {
      cartId: panier.id,
      eventId,
    },
    data: { quantity },
  });

  if (resultat.count === 0) {
    throw new PanierError("Cet événement n'est pas dans votre panier");
  }
}

export async function retirerDuPanier(
  eventId: string
): Promise<void> {
  const panier = await obtenirPanier();

  await prisma.cartItem.deleteMany({
    where: {
      cartId: panier.id,
      eventId,
    },
  });
}

export async function viderPanier(): Promise<void> {
  const panier = await obtenirPanier();

  await prisma.cartItem.deleteMany({
    where: { cartId: panier.id },
  });
}