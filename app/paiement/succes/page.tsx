import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { ChargementCartes } from "@/components/ChargementCartes";
import { MessageRetour } from "@/components/MessageRetour";
import { ResumeCommande } from "@/components/ResumeCommande";
import { trouverCommandeParSession } from "@/lib/retour-paiement";
import { sessionStripeSchema } from "@/lib/validation/retour";

export const metadata: Metadata = { title: "Retour du paiement" };

export default function PageSucces({ searchParams }: PageProps<"/paiement/succes">) {
  return (
    <section aria-labelledby="titre-retour" className="conteneur py-10">
      <Suspense fallback={<ChargementCartes nombre={1} libelle="Chargement de votre commande…" />}>
        <ContenuSucces searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function ContenuSucces({ searchParams }: { searchParams: PageProps<"/paiement/succes">["searchParams"] }) {
  await connection();
  const { session_id } = await searchParams;

  const resultat = sessionStripeSchema.safeParse(session_id);
  const commande = resultat.success ? await trouverCommandeParSession(resultat.data) : null;

  if (!resultat.success || !commande) {
    return (
      <MessageRetour etiquette="Paiement" titre="Commande introuvable" alerte>
        <p className="m-0">Nous ne retrouvons pas cette commande. Vérifiez le lien reçu après le paiement.</p>
      </MessageRetour>
    );
  }

  return (
    <div className="grid items-start gap-8 min-[1100px]:grid-cols-[3fr_2fr]">
      {commande.statut === "PAID" && (
        <MessageRetour etiquette="Paiement" titre="Paiement confirmé">
          <p className="m-0">Merci ! Votre commande est confirmée. Vos billets sont réservés à votre nom.</p>
        </MessageRetour>
      )}
      {commande.statut === "PENDING" && (
        <MessageRetour etiquette="Paiement" titre="En attente de confirmation">
          <p className="m-0">
            Votre paiement a été envoyé. Nous attendons la confirmation de Stripe : cela prend quelques secondes.
          </p>
          <Link href={`/paiement/succes?session_id=${resultat.data}`} className="label">
            Vérifier à nouveau
          </Link>
        </MessageRetour>
      )}
      {(commande.statut === "CANCELED" || commande.statut === "REFUNDED") && (
        <MessageRetour etiquette="Paiement" titre="Commande non confirmée" alerte>
          <p className="m-0">
            Cette commande a été {commande.statut === "REFUNDED" ? "remboursée" : "annulée"}. Les places ont été libérées.
          </p>
        </MessageRetour>
      )}
      <ResumeCommande recap={commande.recap} />
    </div>
  );
}
