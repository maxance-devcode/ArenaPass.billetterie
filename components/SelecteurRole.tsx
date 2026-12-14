import { changerRoleAction } from "@/app/demo/actions";
import { roleCourant } from "@/lib/utilisateur";

const ROLES = [
  { valeur: "CLIENT", libelle: "Client" },
  { valeur: "ADMIN", libelle: "Admin" },
] as const;

export async function SelecteurRole() {
  const role = await roleCourant();

  return (
    <form action={changerRoleAction} className="mt-4 flex flex-wrap items-center gap-3">
      <span className="muted text-[15px]">Mode démo, rôle actuel :</span>
      {ROLES.map(({ valeur, libelle }) => (
        <button
          key={valeur}
          type="submit"
          name="role"
          value={valeur}
          aria-pressed={role === valeur}
          className={role === valeur ? "btn" : "btn secondary"}
        >
          {libelle}
        </button>
      ))}
    </form>
  );
}
