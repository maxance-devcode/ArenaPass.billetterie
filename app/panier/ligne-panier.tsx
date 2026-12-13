"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ChampNombre } from "@/components/ChampNombre";
import { MessagesFormulaire } from "@/components/MessagesFormulaire";
import { formaterCents } from "@/lib/format";
import type { LignePanier } from "@/lib/types";
import type { EtatFormulaire } from "@/lib/validation/formulaire";
import { QUANTITE_MAX } from "@/lib/validation/panier";
import { modifierQuantiteAction, retirerDuPanierAction } from "./actions";

const etatInitial: EtatFormulaire = {};

export function LignePanierEdition({ ligne }: { ligne: LignePanier }) {
  const [etatQuantite, actionQuantite, modificationEnCours] = useActionState(modifierQuantiteAction, etatInitial);
  const [etatRetrait, actionRetrait, retraitEnCours] = useActionState(retirerDuPanierAction, etatInitial);
  const maximum = Math.min(QUANTITE_MAX, ligne.placesRestantes);

  return (
    <div className="card flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[34px]">
          <Link href={`/evenements/${ligne.eventId}`} className="hover:text-[var(--label)]">
            {ligne.titre}
          </Link>
        </h3>
        <p className="m-0 font-bold">{formaterCents(ligne.lineTotalCents)}</p>
      </div>
      <p className="muted m-0 text-[15px]">{formaterCents(ligne.unitPriceCents)} par billet, avant frais et taxes</p>

      <form action={actionQuantite} noValidate className="flex flex-wrap items-end gap-3">
        <input type="hidden" name="eventId" value={ligne.eventId} />
        <div className="w-36">
          <ChampNombre
            id={`quantity-${ligne.eventId}`}
            nom="quantity"
            etiquette="Quantité"
            min={1}
            max={maximum}
            valeur={etatQuantite.valeurs?.quantity ?? String(ligne.quantity)}
            erreurs={etatQuantite.erreurs?.quantity}
          />
        </div>
        <button type="submit" className="btn secondary" disabled={modificationEnCours}>
          {modificationEnCours ? "Traitement…" : "Mettre à jour"}
        </button>
      </form>
      <MessagesFormulaire etat={etatQuantite} />

      <form action={actionRetrait} noValidate>
        <input type="hidden" name="eventId" value={ligne.eventId} />
        <button type="submit" className="btn secondary" disabled={retraitEnCours}>
          {retraitEnCours ? "Traitement…" : "Retirer"}
        </button>
        <MessagesFormulaire etat={etatRetrait} />
      </form>
    </div>
  );
}
