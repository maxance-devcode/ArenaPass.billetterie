"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { COOKIE_ROLE } from "@/lib/utilisateur";
import { roleSchema } from "@/lib/validation/role";

export async function changerRoleAction(formData: FormData) {
  const resultat = roleSchema.safeParse(formData.get("role"));
  if (!resultat.success) return;

  const jar = await cookies();
  jar.set(COOKIE_ROLE, resultat.data, { httpOnly: true, sameSite: "lax", path: "/" });
  revalidatePath("/", "layout");
}
