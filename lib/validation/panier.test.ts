import { describe, expect, it } from "vitest";
import { ajoutPanierSchema, retraitPanierSchema } from "./panier";

describe("ajoutPanierSchema", () => {
  it("accepte une quantité valide et la convertit en nombre", () => {
    const resultat = ajoutPanierSchema.safeParse({ eventId: "ev1", quantity: "2" });
    expect(resultat.success && resultat.data.quantity).toBe(2);
  });

  it.each(["0", "11", "1.5", "abc", "-3", undefined])("refuse la quantité %s", (quantity) => {
    expect(ajoutPanierSchema.safeParse({ eventId: "ev1", quantity }).success).toBe(false);
  });

  it("refuse un champ en trop, comme un prix envoyé par le client", () => {
    expect(ajoutPanierSchema.safeParse({ eventId: "ev1", quantity: "1", priceCents: "1" }).success).toBe(false);
  });

  it("donne des messages en français", () => {
    const resultat = ajoutPanierSchema.safeParse({ eventId: "ev1", quantity: "0" });
    expect(!resultat.success && resultat.error.issues[0].message).toBe("La quantité minimale est 1");
  });
});

describe("retraitPanierSchema", () => {
  it("exige un identifiant valide", () => {
    expect(retraitPanierSchema.safeParse({ eventId: "../x" }).success).toBe(false);
    expect(retraitPanierSchema.safeParse({ eventId: "ev1" }).success).toBe(true);
  });
});
