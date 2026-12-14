import { describe, expect, it } from "vitest";
import { idCommandeSchema, sessionStripeSchema } from "./retour";

describe("sessionStripeSchema", () => {
  it("accepte un identifiant de session Stripe", () => {
    expect(sessionStripeSchema.safeParse("cs_test_a1B2c3").success).toBe(true);
  });

  it("refuse une valeur absente, mal formée ou répétée", () => {
    expect(sessionStripeSchema.safeParse(undefined).success).toBe(false);
    expect(sessionStripeSchema.safeParse("pi_123").success).toBe(false);
    expect(sessionStripeSchema.safeParse("cs_test_1; DROP TABLE").success).toBe(false);
    expect(sessionStripeSchema.safeParse(["cs_test_1", "cs_test_2"]).success).toBe(false);
  });
});

describe("idCommandeSchema", () => {
  it("refuse les caractères dangereux", () => {
    expect(idCommandeSchema.safeParse("abc123").success).toBe(true);
    expect(idCommandeSchema.safeParse("../etc/passwd").success).toBe(false);
  });
});
