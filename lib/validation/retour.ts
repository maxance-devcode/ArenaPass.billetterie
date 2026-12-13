import { z } from "zod";
import { idEvenementSchema } from "./evenement";

export const sessionStripeSchema = z
  .string({ error: "Identifiant de session manquant" })
  .max(255)
  .regex(/^cs_[a-zA-Z0-9_]+$/, { error: "Identifiant de session invalide" });

export const idCommandeSchema = idEvenementSchema;
