import { NavLien } from "@/components/NavLien";
import { estAdmin } from "@/lib/utilisateur";

export async function LienAdmin() {
  if (!(await estAdmin())) return null;
  return (
    <li>
      <NavLien href="/admin">Admin</NavLien>
    </li>
  );
}
