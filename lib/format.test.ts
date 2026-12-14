import { describe, expect, it } from "vitest";
import { formaterCents, formaterDateHeure, formaterHeure } from "./format";


const normal = (s: string) => s.replace(/[  ]/g, " ");

describe("formaterCents", () => {
  it("formate au format québécois", () => {
    expect(normal(formaterCents(4599))).toBe("45,99 $");
    expect(normal(formaterCents(11423))).toBe("114,23 $");
  });

  it("affiche toujours deux décimales, même pour zéro", () => {
    expect(normal(formaterCents(0))).toBe("0,00 $");
    expect(normal(formaterCents(4500))).toBe("45,00 $");
  });

  it("sépare les milliers par une espace", () => {
    expect(normal(formaterCents(123450))).toBe("1 234,50 $");
  });

  it("refuse un montant qui n'est pas un entier en cents", () => {
    expect(() => formaterCents(45.99)).toThrow();
  });
});

describe("dates à l'heure de Montréal", () => {
  it("formate la date et l'heure (UTC-5 en hiver)", () => {
    expect(normal(formaterDateHeure(new Date("2027-02-14T22:00:00Z")))).toBe("14 février 2027 à 17 h 00");
  });

  it("formate l'heure seule", () => {
    expect(normal(formaterHeure(new Date("2026-12-10T19:32:00Z")))).toBe("14 h 32");
  });
});
