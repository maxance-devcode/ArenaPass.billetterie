"use client";

import { useActionState } from "react";
import { MessagesFormulaire } from "@/components/MessagesFormulaire";
import type { EtatFormulaire } from "@/lib/validation/formulaire";
import { payerAction } from "./actions";

const etatInitial: EtatFormulaire = {};

export function BoutonPayer() {
  const [etat, action, enCours] = useActionState(payerAction, etatInitial);

  return (
    <form action={action} className="flex flex-col gap-3">
      <button type="submit" className="btn lg" disabled={enCours}>
        {enCours ? "Redirection vers le paiement…" : "Payer"}
      </button>
      <MessagesFormulaire etat={etat} />
    </form>
  );
}
