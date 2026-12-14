import { cookies } from "next/headers";
import { roleSchema, type Role } from "./validation/role";
import { prisma } from "./prisma";

export const COOKIE_ROLE = "role-demo";

export function lireRole(valeur: string | undefined): Role {
  const resultat = roleSchema.safeParse(valeur);
  return resultat.success ? resultat.data : "CLIENT";
}

export async function roleCourant(): Promise<Role> {
  const jar = await cookies();
  return lireRole(jar.get(COOKIE_ROLE)?.value);
}

export async function utilisateurCourant() {
  const role = await roleCourant();

  const id = role === "ADMIN"
    ? "demo-admin"
    : "demo-client";

  const utilisateur = await prisma.user.findUnique({
    where: { id },
  });

  if (!utilisateur) {
    throw new Error("Utilisateur introuvable");
  }

  return utilisateur;
}

export async function estAdmin(): Promise<boolean> {
  const utilisateur = await utilisateurCourant();
  return utilisateur.role === "ADMIN";
}