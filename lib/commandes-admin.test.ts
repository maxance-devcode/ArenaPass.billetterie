import { describe, expect, it, vi } from "vitest";
import { listerCommandes, resumerCommandes } from "./commandes-admin";

vi.mock("./utilisateur", () => ({
  estAdmin: vi.fn(async () => true),
}));

vi.mock("./prisma", () => ({
  prisma: {
    order: {
      findMany: vi.fn(async () => [
        {
          id: "cmd_1006",
          user: { email: "client6@exemple.ca" },
          status: "PENDING",
          totalCents: 7450,
          createdAt: new Date(),
        },
        {
          id: "cmd_1005",
          user: { email: "client5@exemple.ca" },
          status: "PAID",
          totalCents: 16505,
          createdAt: new Date(),
        },
        {
          id: "cmd_1004",
          user: { email: "client4@exemple.ca" },
          status: "PAID",
          totalCents: 12952,
          createdAt: new Date(),
        },
        {
          id: "cmd_1003",
          user: { email: "client3@exemple.ca" },
          status: "CANCELED",
          totalCents: 5501,
          createdAt: new Date(),
        },
        {
          id: "cmd_1002",
          user: { email: "client2@exemple.ca" },
          status: "REFUNDED",
          totalCents: 3133,
          createdAt: new Date(),
        },
        {
          id: "cmd_1001",
          user: { email: "client1@exemple.ca" },
          status: "PAID",
          totalCents: 11423,
          createdAt: new Date(),
        },
      ]),
    },
  },
}));

describe("resumerCommandes", () => {
  it("compte par statut et additionne seulement les commandes payées", async () => {
    const resume = resumerCommandes(await listerCommandes());

    expect(resume.parStatut).toEqual({
      PENDING: 1,
      PAID: 3,
      CANCELED: 1,
      REFUNDED: 1,
    });

    expect(resume.revenuPayeCents).toBe(
      16505 + 12952 + 11423
    );
  });

  it("renvoie des zéros pour une liste vide", () => {
    expect(resumerCommandes([])).toEqual({
      parStatut: {
        PENDING: 0,
        PAID: 0,
        CANCELED: 0,
        REFUNDED: 0,
      },
      revenuPayeCents: 0,
    });
  });
});