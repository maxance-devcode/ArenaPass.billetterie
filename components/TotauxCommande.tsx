import { formaterCents } from "@/lib/format";
import type { Recapitulatif } from "@/lib/types";

type Props = {
  recap: Pick<Recapitulatif, "subtotalCents" | "feesCents" | "tpsCents" | "tvqCents" | "totalCents">;
};

export function TotauxCommande({ recap }: Props) {
  const lignes: [string, number][] = [
    ["Sous-total", recap.subtotalCents],
    ["Frais de service", recap.feesCents],
    ["TPS (5 %)", recap.tpsCents],
    ["TVQ (9,975 %)", recap.tvqCents],
  ];

  return (
    <dl className="m-0 flex flex-col gap-3">
      {lignes.map(([libelle, cents]) => (
        <div key={libelle} className="flex justify-between gap-4">
          <dt className="muted">{libelle}</dt>
          <dd className="m-0">{formaterCents(cents)}</dd>
        </div>
      ))}
      <div className="mt-2 flex items-baseline justify-between gap-4 rounded-[var(--r-field)] bg-[var(--surface-2)] px-4 py-3">
        <dt className="label">Total</dt>
        <dd className="titre m-0 text-[40px]">{formaterCents(recap.totalCents)}</dd>
      </div>
    </dl>
  );
}
