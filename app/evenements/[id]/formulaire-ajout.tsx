"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ajouterAuPanierAction } from "@/app/panier/actions";
import { ChampNombre } from "@/components/ChampNombre";
import { MessagesFormulaire } from "@/components/MessagesFormulaire";
import type { EtatFormulaire } from "@/lib/validation/formulaire";

const etatInitial: EtatFormulaire = {};

export function FormulaireAjout({ eventId, maximum }: { eventId: string; maximum: number }) {
  const [etat, action, enCours] = useActionState(ajouterAuPanierAction, etatInitial);

  return (
    <form action={action} noValidate className="flex flex-col gap-4">
      <input type="hidden" name="eventId" value={eventId} />
      <ChampNombre
        id="quantity"
        nom="quantity"
        etiquette="Nombre de billets"
        min={1}
        max={maximum}
        valeur={etat.valeurs?.quantity ?? "1"}
        erreurs={etat.erreurs?.quantity}
      />
      <MessagesFormulaire etat={etat} />
      <button type="submit" className="btn lg" disabled={enCours}>
        {enCours ? "Traitement…" : "Ajouter au panier"}
      </button>
      {etat.succes && (
        <Link href="/panier" className="label">
          Voir le panier
        </Link>
      )}
    </form>
  );
}
