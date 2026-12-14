import { z } from "zod";
import { idEvenementSchema } from "./evenement";

z.config(z.locales.fr());

export const QUANTITE_MAX = 10;

const quantite = z.coerce
  .number({ error: "Indiquez une quantité en chiffres" })
  .int({ error: "La quantité doit être un nombre entier" })
  .min(1, { error: "La quantité minimale est 1" })
  .max(QUANTITE_MAX, { error: `Vous pouvez réserver au plus ${QUANTITE_MAX} billets à la fois` });

export const ajoutPanierSchema = z.strictObject({ eventId: idEvenementSchema, quantity: quantite });
export const modificationPanierSchema = z.strictObject({ eventId: idEvenementSchema, quantity: quantite });
export const retraitPanierSchema = z.strictObject({ eventId: idEvenementSchema });
