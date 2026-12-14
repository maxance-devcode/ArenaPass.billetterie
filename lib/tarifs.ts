export type PrixBillet = {
  prixCents: number;
  fraisCents: number;
  tpsCents: number;
  tvqCents: number;
  totalCents: number;
};

const FRAIS_FIXES_CENTS = 150;
const FRAIS_POURCENT = 3000;
const TPS = 5000;
const TVQ = 9975;
const DIVISEUR = 100_000;

function verifierCents(montant: number) {
  if (!Number.isInteger(montant) || montant < 0) {
    throw new Error(`Montant invalide : ${montant} doit être un entier positif en cents`);
  }
}

export function calculerFrais(prixCents: number): number {
  verifierCents(prixCents);
  return FRAIS_FIXES_CENTS + Math.round((prixCents * FRAIS_POURCENT) / DIVISEUR);
}

export function calculerTaxes(baseCents: number): { tpsCents: number; tvqCents: number } {
  verifierCents(baseCents);
  return {
    tpsCents: Math.round((baseCents * TPS) / DIVISEUR),
    tvqCents: Math.round((baseCents * TVQ) / DIVISEUR),
  };
}

export function calculerPrixBillet(prixCents: number): PrixBillet {
  const fraisCents = calculerFrais(prixCents);
  const base = prixCents + fraisCents;
  const { tpsCents, tvqCents } = calculerTaxes(base);
  return { prixCents, fraisCents, tpsCents, tvqCents, totalCents: base + tpsCents + tvqCents };
}
