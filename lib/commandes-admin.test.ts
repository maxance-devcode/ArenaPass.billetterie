import { describe, expect, it } from "vitest";
import { listerCommandes, resumerCommandes } from "./commandes-admin";

describe("resumerCommandes", () => {
  it("compte par statut et additionne seulement les commandes payées", async () => {
    const resume = resumerCommandes(await listerCommandes());
    expect(resume.parStatut).toEqual({ PENDING: 1, PAID: 3, CANCELED: 1, REFUNDED: 1 });
    expect(resume.revenuPayeCents).toBe(16505 + 12952 + 11423);
  });

  it("renvoie des zéros pour une liste vide", () => {
    expect(resumerCommandes([])).toEqual({
      parStatut: { PENDING: 0, PAID: 0, CANCELED: 0, REFUNDED: 0 },
      revenuPayeCents: 0,
    });
  });
});
