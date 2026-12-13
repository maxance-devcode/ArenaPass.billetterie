import { z } from "zod";

export type EtatFormulaire = {
  erreurs?: Record<string, string[] | undefined>;
  erreurGenerales?: string[];
  succes?: string;
  valeurs?: Record<string, string>;
};

export function formulaireEnObjet(formData: FormData): Record<string, string> {
  const objet: Record<string, string> = {};
  for (const [nom, valeur] of formData.entries()) {
    if (nom.startsWith("$ACTION")) continue;
    if (typeof valeur === "string" && valeur.trim() !== "") objet[nom] = valeur;
  }
  return objet;
}

export function etatErreurZod(erreur: z.ZodError, valeurs: Record<string, string>): EtatFormulaire {
  const { fieldErrors, formErrors } = z.flattenError(erreur);
  const erreurs: Record<string, string[] | undefined> = fieldErrors;
  return { erreurs, erreurGenerales: [...formErrors, ...(erreurs.eventId ?? [])], valeurs };
}
