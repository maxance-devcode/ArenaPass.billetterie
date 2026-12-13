import { FormulaireAjout } from "@/app/evenements/[id]/formulaire-ajout";
import { formaterCents } from "@/lib/format";
import type { EvenementCatalogue } from "@/lib/types";
import { QUANTITE_MAX } from "@/lib/validation/panier";

export function ZoneAchat({ evenement }: { evenement: EvenementCatalogue }) {
  const complet = evenement.placesRestantes <= 0;

  return (
    <div className="card flex flex-col gap-4">
      <p className="label m-0">À partir de</p>
      <p className="titre m-0 text-[56px]">{formaterCents(evenement.prixCents)}</p>
      <p className="muted m-0 text-[15px]">
        Avant frais et taxes. {complet ? "Complet." : `${evenement.placesRestantes} places restantes.`}
      </p>
      {complet ? (
        <button type="button" className="btn lg" disabled>
          Complet
        </button>
      ) : (
        <FormulaireAjout eventId={evenement.id} maximum={Math.min(QUANTITE_MAX, evenement.placesRestantes)} />
      )}
    </div>
  );
}
