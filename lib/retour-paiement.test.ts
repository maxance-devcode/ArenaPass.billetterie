import { describe, expect, it, vi } from "vitest";
import {
  reservationEstActive,
  trouverCommande,
  trouverCommandeParSession,
} from "./retour-paiement";

vi.mock("./utilisateur", () => ({
  utilisateurCourant: vi.fn(async () => ({
    id: "demo-client",
    role: "CLIENT",
  })),
}));

vi.mock("./prisma", () => {
  function commandeDemo(
    id: string,
    status: string,
    minutes: number
  ) {
    return {
      id,
      userId: "demo-client",
      status,
      stripeSessionId: `cs_test_${id}`,
      expiresAt: new Date(Date.now() + minutes * 60_000),

      subtotalCents: 10500,
      feesCents: 765,
      tpsCents: 563,
      tvqCents: 1124,
      totalCents: 12952,

      items: [
        {
          eventId: "ev1",
          eventTitle: "Gala de boxe amateur",
          unitPriceCents: 4500,
          quantity: 2,
          event: { placesRestantes: 120 },
        },
        {
          eventId: "ev2",
          eventTitle: "Tournoi de jiu-jitsu",
          unitPriceCents: 1500,
          quantity: 1,
          event: { placesRestantes: 64 },
        },
      ],
    };
  }

  return {
    prisma: {
      order: {
        findFirst: vi.fn(async ({ where }) => {
          const commandes = [
            commandeDemo("demo_attente", "PENDING", 30),
            commandeDemo("demo_payee", "PAID", -5),
            commandeDemo("demo_expiree", "CANCELED", -40),
          ];

          return commandes.find(
            (c) =>
              c.userId === where.userId &&
              (!where.id || c.id === where.id) &&
              (!where.stripeSessionId ||
                c.stripeSessionId === where.stripeSessionId)
          ) ?? null;
        }),
      },
    },
  };
});

describe("retour-paiement", () => {
  it("retrouve une commande par session Stripe ou par identifiant", async () => {
    const parSession = await trouverCommandeParSession(
      "cs_test_demo_attente"
    );

    const parId = await trouverCommande("demo_attente");

    expect(parSession?.id).toBe("demo_attente");
    expect(parId?.statut).toBe("PENDING");
  });

  it("renvoie null pour une commande inconnue", async () => {
    expect(
      await trouverCommandeParSession("cs_test_inconnue")
    ).toBeNull();

    expect(
      await trouverCommande("inconnue")
    ).toBeNull();
  });

  it("calcule un total cohérent pour 2 × 45 $ + 1 × 15 $", async () => {
    const commande = await trouverCommande("demo_payee");

    expect(commande?.recap.subtotalCents).toBe(10500);
    expect(commande?.recap.totalCents).toBe(12952);

    expect(
      commande?.recap.lignes.reduce(
        (total, ligne) => total + ligne.lineTotalCents,
        0
      )
    ).toBe(10500);
  });

  it("considère la réservation active seulement si la commande est en attente et non expirée", async () => {
    expect(
      reservationEstActive((await trouverCommande("demo_attente"))!)
    ).toBe(true);

    expect(
      reservationEstActive((await trouverCommande("demo_payee"))!)
    ).toBe(false);

    expect(
      reservationEstActive((await trouverCommande("demo_expiree"))!)
    ).toBe(false);
  });
});