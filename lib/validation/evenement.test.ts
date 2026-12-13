import { describe, expect, it } from "vitest";
import { idEvenementSchema } from "./evenement";

describe("idEvenementSchema", () => {
  it("accepte un identifiant simple", () => {
    expect(idEvenementSchema.safeParse("ev1").success).toBe(true);
  });

  it.each(["", "../etc/passwd", "a b", "x".repeat(65), "<script>"])("refuse %j", (valeur) => {
    expect(idEvenementSchema.safeParse(valeur).success).toBe(false);
  });
});
