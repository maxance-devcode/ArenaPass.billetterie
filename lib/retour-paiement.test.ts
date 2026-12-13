import { describe, expect, it } from "vitest";
import { reservationEstActive, trouverCommande, trouverCommandeParSession } from "./retour-paiement";

describe("retour-paiement", () => {
  it("retrouve une commande par session Stripe ou par identifiant", async () => {
    const parSession = await trouverCommandeParSession("cs_test_demo_attente");
    const parId = await trouverCommande("demo_attente");
    expect(parSession?.id).toBe("demo_attente");
    expect(parId?.statut).toBe("PENDING");
  });

  it("renvoie null pour une commande inconnue", async () => {
    expect(await trouverCommandeParSession("cs_test_inconnue")).toBeNull();
    expect(await trouverCommande("inconnue")).toBeNull();
  });

  it("calcule un total cohérent pour 2 × 45 $ + 1 × 15 $", async () => {
    const commande = await trouverCommande("demo_payee");
    expect(commande?.recap.subtotalCents).toBe(10500);
    expect(commande?.recap.totalCents).toBe(12952);
  });

  it("considère la réservation active seulement si la commande est en attente et non expirée", async () => {
    expect(reservationEstActive((await trouverCommande("demo_attente"))!)).toBe(true);
    expect(reservationEstActive((await trouverCommande("demo_payee"))!)).toBe(false);
    expect(reservationEstActive((await trouverCommande("demo_expiree"))!)).toBe(false);
  });
});
