import type { StatutCommande } from "@/lib/types";

const STATUTS: Record<StatutCommande, { libelle: string; symbole: string }> = {
  PENDING: { libelle: "En attente", symbole: "…" },
  PAID: { libelle: "Payée", symbole: "✓" },
  CANCELED: { libelle: "Annulée", symbole: "✕" },
  REFUNDED: { libelle: "Remboursée", symbole: "↺" },
};

export function BadgeStatut({ statut }: { statut: StatutCommande }) {
  const { libelle, symbole } = STATUTS[statut];
  return (
    <span className="label inline-block">
      <span aria-hidden="true">{symbole} </span>
      {libelle}
    </span>
  );
}
