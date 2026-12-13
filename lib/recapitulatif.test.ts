import { describe, expect, it } from "vitest";
import { calculerRecapitulatif } from "./recapitulatif";
import type { LignePanier } from "./types";

const ligne = (eventId: string, unitPriceCents: number, quantity: number): LignePanier => ({
  eventId,
  titre: eventId,
  unitPriceCents,
  quantity,
  lineTotalCents: unitPriceCents * quantity,
  placesRestantes: 100,
});

describe("calculerRecapitulatif", () => {
  it("45,00 $ + 15,00 $ donnent 74,50 $", () => {
    const r = calculerRecapitulatif([ligne("a", 4500, 1), ligne("b", 1500, 1)]);
    expect([r.subtotalCents, r.feesCents, r.tpsCents, r.tvqCents, r.totalCents]).toEqual([6000, 480, 324, 646, 7450]);
  });

  it("les frais sont comptés par billet", () => {
    const r = calculerRecapitulatif([ligne("a", 4500, 3)]);
    expect([r.subtotalCents, r.feesCents, r.tpsCents, r.tvqCents, r.totalCents]).toEqual([13500, 855, 718, 1432, 16505]);
  });

  it("un panier vide vaut zéro", () => {
    expect(calculerRecapitulatif([]).totalCents).toBe(0);
  });
});
