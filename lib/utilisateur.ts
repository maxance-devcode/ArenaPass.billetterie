import { cookies } from "next/headers";
import { roleSchema, type Role } from "./validation/role";

export const COOKIE_ROLE = "role-demo";

export function lireRole(valeur: string | undefined): Role {
  const resultat = roleSchema.safeParse(valeur);
  return resultat.success ? resultat.data : "CLIENT";
}

export async function roleCourant(): Promise<Role> {
  const jar = await cookies();
  return lireRole(jar.get(COOKIE_ROLE)?.value);
}

export async function estAdmin(): Promise<boolean> {
  return (await roleCourant()) === "ADMIN";
}
