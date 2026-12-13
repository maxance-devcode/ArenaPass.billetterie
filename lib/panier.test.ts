import { beforeEach, describe, expect, it } from "vitest";
import { ajouterAuPanier, lirePanier, modifierQuantite, PanierError, retirerDuPanier, viderPanier } from "./panier";

beforeEach(() => viderPanier());

describe("panier", () => {
  it("additionne les ajouts du même événement", async () => {
    await ajouterAuPanier("ev1", 2);
    await ajouterAuPanier("ev1", 3);
    const [ligne] = await lirePanier();
    expect(ligne.quantity).toBe(5);
    expect(ligne.lineTotalCents).toBe(5 * 4500);
  });

  it("refuse de dépasser les places restantes", async () => {
    await expect(ajouterAuPanier("ev3", 9)).rejects.toBeInstanceOf(PanierError);
  });

  it("refuse un événement complet ou inconnu", async () => {
    await expect(ajouterAuPanier("ev5", 1)).rejects.toThrow("complet");
    await expect(ajouterAuPanier("inconnu", 1)).rejects.toThrow("n'existe plus");
  });

  it("modifie puis retire une ligne", async () => {
    await ajouterAuPanier("ev2", 1);
    await modifierQuantite("ev2", 4);
    expect((await lirePanier())[0].quantity).toBe(4);
    await retirerDuPanier("ev2");
    expect(await lirePanier()).toEqual([]);
  });
});
