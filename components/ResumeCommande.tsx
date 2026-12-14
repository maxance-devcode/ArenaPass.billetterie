import { TotauxCommande } from "@/components/TotauxCommande";
import { formaterCents } from "@/lib/format";
import type { Recapitulatif } from "@/lib/types";

export function ResumeCommande({ recap }: { recap: Recapitulatif }) {
  return (
    <div className="card flex flex-col gap-5">
      <h2 className="text-[40px]">Votre commande</h2>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {recap.lignes.map((ligne) => (
          <li key={ligne.eventId} className="flex justify-between gap-4">
            <span>
              {ligne.quantity} × {ligne.titre}
            </span>
            <span>{formaterCents(ligne.lineTotalCents)}</span>
          </li>
        ))}
      </ul>
      <TotauxCommande recap={recap} />
    </div>
  );
}
