import { calculerFrais, calculerTaxes } from "./tarifs";
import type { LignePanier, Recapitulatif } from "./types";

export function calculerRecapitulatif(lignes: LignePanier[]): Recapitulatif {
  const subtotalCents = lignes.reduce((somme, l) => somme + l.lineTotalCents, 0);
  const feesCents = lignes.reduce((somme, l) => somme + calculerFrais(l.unitPriceCents) * l.quantity, 0);
  const { tpsCents, tvqCents } = calculerTaxes(subtotalCents + feesCents);

  return {
    lignes,
    subtotalCents,
    feesCents,
    tpsCents,
    tvqCents,
    totalCents: subtotalCents + feesCents + tpsCents + tvqCents,
  };
}
