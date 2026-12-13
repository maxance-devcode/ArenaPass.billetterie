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

export function calculerPrixBillet(prixCents: number): PrixBillet {
  if (!Number.isInteger(prixCents) || prixCents < 0) {
    throw new Error(`Prix invalide : ${prixCents} doit être un entier positif en cents`);
  }
  const fraisCents = FRAIS_FIXES_CENTS + Math.round((prixCents * FRAIS_POURCENT) / DIVISEUR);
  const base = prixCents + fraisCents;
  const tpsCents = Math.round((base * TPS) / DIVISEUR);
  const tvqCents = Math.round((base * TVQ) / DIVISEUR);
  return { prixCents, fraisCents, tpsCents, tvqCents, totalCents: base + tpsCents + tvqCents };
}
