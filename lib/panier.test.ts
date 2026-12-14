import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  ajouterAuPanier,
  lirePanier,
  modifierQuantite,
  PanierError,
  retirerDuPanier,
  viderPanier,
} from "./panier";
import { evenementsFactices } from "./donnees-factices";

vi.mock("./utilisateur", () => ({
  utilisateurCourant: vi.fn(async () => ({
    id: "demo-client",
    role: "CLIENT",
  })),
}));

const articles = vi.hoisted(() => new Map<string, number>());

vi.mock("./prisma", () => ({
  prisma: {
    cart: {
      upsert: vi.fn(async () => ({
        id: "cart-test",
        userId: "demo-client",
      })),
    },

    event: {
      findUnique: vi.fn(async ({ where }) =>
        evenementsFactices.find((e) => e.id === where.id) ?? null
      ),
    },

    cartItem: {
      findMany: vi.fn(async () =>
        Array.from(articles.entries()).map(([eventId, quantity]) => ({
          eventId,
          quantity,
          event: evenementsFactices.find((e) => e.id === eventId),
        }))
      ),

      findUnique: vi.fn(async ({ where }) => {
        const eventId = where.cartId_eventId.eventId;
        const quantity = articles.get(eventId);

        return quantity === undefined
          ? null
          : { eventId, quantity };
      }),

      upsert: vi.fn(async ({ where, update, create }) => {
        const eventId = where.cartId_eventId.eventId;

        const quantity = articles.has(eventId)
          ? update.quantity
          : create.quantity;

        articles.set(eventId, quantity);

        return { eventId, quantity };
      }),

      updateMany: vi.fn(async ({ where, data }) => {
        if (!articles.has(where.eventId)) {
          return { count: 0 };
        }

        articles.set(where.eventId, data.quantity);

        return { count: 1 };
      }),

      deleteMany: vi.fn(async ({ where }) => {
        if (where.eventId) {
          return { count: articles.delete(where.eventId) ? 1 : 0 };
        }

        const count = articles.size;
        articles.clear();

        return { count };
      }),
    },
  },
}));

beforeEach(async () => {
  await viderPanier();
});

describe("panier", () => {
  it("additionne les ajouts du même événement", async () => {
    await ajouterAuPanier("ev1", 2);
    await ajouterAuPanier("ev1", 3);

    const [ligne] = await lirePanier();

    expect(ligne.quantity).toBe(5);
    expect(ligne.lineTotalCents).toBe(5 * 4500);
  });

  it("refuse de dépasser les places restantes", async () => {
    await expect(
      ajouterAuPanier("ev3", 9)
    ).rejects.toBeInstanceOf(PanierError);
  });

  it("refuse un événement complet ou inconnu", async () => {
    await expect(
      ajouterAuPanier("ev5", 1)
    ).rejects.toThrow("complet");

    await expect(
      ajouterAuPanier("inconnu", 1)
    ).rejects.toThrow("n'existe plus");
  });

  it("modifie puis retire une ligne", async () => {
    await ajouterAuPanier("ev2", 1);
    await modifierQuantite("ev2", 4);

    expect((await lirePanier())[0].quantity).toBe(4);

    await retirerDuPanier("ev2");

    expect(await lirePanier()).toEqual([]);
  });
});