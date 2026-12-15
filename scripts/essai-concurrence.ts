import { randomUUID } from "node:crypto";
import { prisma } from "../lib/prisma";
import { creerCommandePourUtilisateur } from "../lib/commandes";

async function main() {
  const prefixe = `test-${randomUUID()}`;
  const eventId = `${prefixe}-event`;

  try {
    await prisma.event.create({
      data: {
        id: eventId,
        titre: "Test de concurrence",
        sport: "Boxe",
        dateDebut: new Date(Date.now() + 86400000),
        lieu: "Test",
        description: "Événement temporaire",
        prixCents: 4500,
        capacite: 5,
        placesRestantes: 5,
      },
    });

    const utilisateurs = [];

    for (let i = 0; i < 20; i++) {
      const utilisateur = await prisma.user.create({
        data: {
          id: `${prefixe}-${i}`,
          nom: `Client test ${i}`,
          email: `${prefixe}-${i}@arenapass.test`,
          role: "CLIENT",
          cart: {
            create: {
              items: {
                create: {
                  eventId,
                  quantity: 1,
                },
              },
            },
          },
        },
      });

      utilisateurs.push(utilisateur);
    }

    console.log("Lancement de 20 réservations simultanées...");

    const resultats = await Promise.allSettled(
      utilisateurs.map((utilisateur) =>
        creerCommandePourUtilisateur(utilisateur.id)
      )
    );

    const reussies = resultats.filter(
      (r) => r.status === "fulfilled"
    ).length;

    const refusees = resultats.length - reussies;

    const evenement = await prisma.event.findUniqueOrThrow({
      where: { id: eventId },
    });

    const commandes = await prisma.order.findMany({
      where: {
        userId: { startsWith: prefixe },
      },
      include: { items: true },
    });

    const billetsReserves = commandes.reduce(
      (total, commande) =>
        total + commande.items.reduce(
          (somme, item) => somme + item.quantity,
          0
        ),
      0
    );

    console.log("Tentatives :", resultats.length);
    console.log("Réservations réussies :", reussies);
    console.log("Réservations refusées :", refusees);
    console.log("Billets réservés :", billetsReserves);
    console.log("Places restantes :", evenement.placesRestantes);

    if (
      reussies !== 5 ||
      refusees !== 15 ||
      billetsReserves !== 5 ||
      evenement.placesRestantes !== 0
    ) {
      throw new Error("ÉCHEC DU TEST DE CONCURRENCE");
    }

    console.log("SUCCÈS : aucune survente détectée.");
  } finally {
    // Nettoyer uniquement les données de ce test
    await prisma.$transaction([
      prisma.orderItem.deleteMany({
        where: {
          order: {
            userId: { startsWith: prefixe },
          },
        },
      }),
      prisma.order.deleteMany({
        where: {
          userId: { startsWith: prefixe },
        },
      }),
      prisma.cartItem.deleteMany({
        where: {
          cart: {
            userId: { startsWith: prefixe },
          },
        },
      }),
      prisma.cart.deleteMany({
        where: {
          userId: { startsWith: prefixe },
        },
      }),
      prisma.user.deleteMany({
        where: {
          id: { startsWith: prefixe },
        },
      }),
      prisma.event.deleteMany({
        where: { id: eventId },
      }),
    ]);

    console.log("Données de test supprimées.");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });