"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  ajouterAuPanier,
  modifierQuantite,
  PanierError,
  retirerDuPanier,
} from "@/lib/panier";

import {
  etatErreurZod,
  formulaireEnObjet,
  type EtatFormulaire,
} from "@/lib/validation/formulaire";

import {
  ajoutPanierSchema,
  modificationPanierSchema,
  retraitPanierSchema,
} from "@/lib/validation/panier";

import {
  creerCommandeDepuisPanier,
  CommandeError,
} from "@/lib/commandes";

import {
  creerSessionPaiement,
  PaiementError,
} from "@/lib/paiement";

export async function ajouterAuPanierAction(
  _etatPrecedent: EtatFormulaire,
  formData: FormData
): Promise<EtatFormulaire> {
  const valeurs = formulaireEnObjet(formData);
  const resultat = ajoutPanierSchema.safeParse(valeurs);

  if (!resultat.success) {
    return etatErreurZod(resultat.error, valeurs);
  }

  try {
    await ajouterAuPanier(
      resultat.data.eventId,
      resultat.data.quantity
    );
  } catch (erreur) {
    if (erreur instanceof PanierError) {
      return {
        erreurGenerales: [erreur.message],
        valeurs,
      };
    }

    throw erreur;
  }

  revalidatePath("/panier");

  return { succes: "Billets ajoutés au panier" };
}

export async function modifierQuantiteAction(
  _etatPrecedent: EtatFormulaire,
  formData: FormData
): Promise<EtatFormulaire> {
  const valeurs = formulaireEnObjet(formData);
  const resultat = modificationPanierSchema.safeParse(valeurs);

  if (!resultat.success) {
    return etatErreurZod(resultat.error, valeurs);
  }

  try {
    await modifierQuantite(
      resultat.data.eventId,
      resultat.data.quantity
    );
  } catch (erreur) {
    if (erreur instanceof PanierError) {
      return {
        erreurGenerales: [erreur.message],
        valeurs,
      };
    }

    throw erreur;
  }

  revalidatePath("/panier");

  return { succes: "Quantité mise à jour" };
}

export async function retirerDuPanierAction(
  _etatPrecedent: EtatFormulaire,
  formData: FormData
): Promise<EtatFormulaire> {
  const valeurs = formulaireEnObjet(formData);
  const resultat = retraitPanierSchema.safeParse(valeurs);

  if (!resultat.success) {
    return etatErreurZod(resultat.error, valeurs);
  }

  await retirerDuPanier(resultat.data.eventId);

  revalidatePath("/panier");

  return { succes: "Billets retirés du panier" };
}

// Création de la commande et redirection vers Stripe
export async function payerAction(): Promise<EtatFormulaire> {
  let urlPaiement: string;

  try {
    const commande = await creerCommandeDepuisPanier();

    urlPaiement = await creerSessionPaiement(commande.id);
  } catch (erreur) {
    if (
      erreur instanceof CommandeError ||
      erreur instanceof PaiementError
    ) {
      return {
        erreurGenerales: [erreur.message],
      };
    }

    console.error("Erreur lors du paiement :", erreur);

    return {
      erreurGenerales: [
        "Impossible de démarrer le paiement.",
      ],
    };
  }

  revalidatePath("/panier");
  revalidatePath("/evenements");

  redirect(urlPaiement);
}