export type StatutCommande = "PENDING" | "PAID" | "CANCELED" | "REFUNDED";

export type EvenementCatalogue = {
  id: string;
  titre: string;
  sport: string;
  dateDebut: Date;
  lieu: string;
  description: string;
  imageUrl: string | null; 
  prixCents: number; 
  placesRestantes: number;
};

export type LignePanier = {
  eventId: string;
  titre: string;
  unitPriceCents: number;
  quantity: number;
  lineTotalCents: number;
  placesRestantes: number;
};

export type Recapitulatif = {
  lignes: LignePanier[];
  subtotalCents: number;
  feesCents: number;
  tpsCents: number;
  tvqCents: number;
  totalCents: number;
};

export type CommandeAdmin = {
  id: string;
  email: string;
  status: StatutCommande;
  totalCents: number;
  createdAt: Date;
};
