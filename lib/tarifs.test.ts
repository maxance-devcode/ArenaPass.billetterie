import { describe, expect, it } from "vitest";
import { calculerPrixBillet } from "./tarifs";

describe("calculerPrixBillet", () => {
  it.each([
    [1500, 1949],
    [2500, 3133],
    [4500, 5501],
    [9500, 11423],
  ])("%i cents de prix donne %i cents au total", (prix, total) => {
    expect(calculerPrixBillet(prix).totalCents).toBe(total);
  });

  it("détaille frais et taxes pour 45,00 $", () => {
    expect(calculerPrixBillet(4500)).toEqual({
      prixCents: 4500, fraisCents: 285, tpsCents: 239, tvqCents: 477, totalCents: 5501,
    });
  });

  it("refuse un prix qui n'est pas un entier en cents", () => {
    expect(() => calculerPrixBillet(45.5)).toThrow();
    expect(() => calculerPrixBillet(-1)).toThrow();
  });
});
