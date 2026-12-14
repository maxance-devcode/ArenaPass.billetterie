import { PrismaClient } from "@prisma/client";
import { evenementsFactices } from "../lib/donnees-factices";

const prisma = new PrismaClient();

async function main() {
  // Création du client de démonstration
  const client = await prisma.user.upsert({
    where: { email: "client@arenapass.test" },
    update: {},
    create: {
      id: "demo-client",
      email: "client@arenapass.test",
      nom: "Client Demo",
      role: "CLIENT",
    },
  });

  // Création de l'administrateur
  await prisma.user.upsert({
    where: { email: "admin@arenapass.test" },
    update: {},
    create: {
      id: "demo-admin",
      email: "admin@arenapass.test",
      nom: "Admin Demo",
      role: "ADMIN",
    },
  });

  // Création des événements sportifs
  for (const evenement of evenementsFactices) {
    await prisma.event.upsert({
      where: { id: evenement.id },
      update: {},
      create: {
        ...evenement,
        capacite: Math.max(evenement.placesRestantes, 100),
      },
    });
  }

  // Création du panier du client
  await prisma.cart.upsert({
    where: { userId: client.id },
    update: {},
    create: {
      userId: client.id,
    },
  });

  // Création d'une commande de démonstration
  await prisma.order.upsert({
    where: { id: "commande-demo" },
    update: {},
    create: {
      id: "commande-demo",
      userId: client.id,
      status: "CANCELED",
      subtotalCents: 4500,
      feesCents: 285,
      tpsCents: 239,
      tvqCents: 477,
      totalCents: 5501,
      expiresAt: new Date(),
      items: {
        create: {
          eventId: "ev1",
          eventTitle: "Gala de boxe amateur",
          unitPriceCents: 4500,
          quantity: 1,
        },
      },
    },
  });

  console.log("Seed ArenaPass termine avec succes.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });