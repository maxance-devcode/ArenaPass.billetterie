import { describe, expect, it } from "vitest";
import { lireRole } from "./utilisateur";
import { roleSchema } from "./validation/role";

describe("lireRole", () => {
  it("reconnaît les deux rôles de démonstration", () => {
    expect(lireRole("ADMIN")).toBe("ADMIN");
    expect(lireRole("CLIENT")).toBe("CLIENT");
  });

  it("retombe sur CLIENT pour toute autre valeur", () => {
    expect(lireRole(undefined)).toBe("CLIENT");
    expect(lireRole("admin")).toBe("CLIENT");
    expect(lireRole("SUPERADMIN")).toBe("CLIENT");
  });
});

describe("roleSchema", () => {
  it("refuse un rôle inconnu", () => {
    expect(roleSchema.safeParse("ROOT").success).toBe(false);
  });
});