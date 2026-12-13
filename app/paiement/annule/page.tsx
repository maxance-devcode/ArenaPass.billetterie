import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { ChargementCartes } from "@/components/ChargementCartes";
import { MessageRetour } from "@/components/MessageRetour";
import { ResumeCommande } from "@/components/ResumeCommande";
import { formaterHeure } from "@/lib/format";
import { reservationEstActive, trouverCommande } from "@/lib/retour-paiement";
import { idCommandeSchema } from "@/lib/validation/retour";

export const metadata: Metadata = { title: "Paiement annulé" };

export default function PageAnnule({ searchParams }: PageProps<"/paiement/annule">) {
  return (
    <section aria-labelledby="titre-retour" className="conteneur py-10">
      <Suspense fallback={<ChargementCartes nombre={1} libelle="Chargement de votre commande…" />}>
        <ContenuAnnule searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function ContenuAnnule({ searchParams }: { searchParams: PageProps<"/paiement/annule">["searchParams"] }) {
  await connection();
  const { commande: idBrut } = await searchParams;

  const resultat = idCommandeSchema.safeParse(idBrut);
  const commande = resultat.success ? await trouverCommande(resultat.data) : null;

  if (!resultat.success || !commande) {
    return (
      <MessageRetour etiquette="Paiement" titre="Commande introuvable" alerte>
        <p className="m-0">Nous ne retrouvons pas cette commande.</p>
        <Link href="/panier" className="label">
          Retourner au panier
        </Link>
      </MessageRetour>
    );
  }

  const reservationActive = reservationEstActive(commande);

  return (
    <div className="grid items-start gap-8 min-[1100px]:grid-cols-[3fr_2fr]">
      <MessageRetour etiquette="Paiement" titre="Paiement annulé">
        {reservationActive ? (
          <p className="m-0">
            Aucun montant n&apos;a été prélevé. Vos places restent réservées jusqu&apos;à{" "}
            <strong>{formaterHeure(commande.reserveJusqua)}</strong> (heure de Montréal).
          </p>
        ) : (
          <p className="m-0">Aucun montant n&apos;a été prélevé. La réservation est terminée et les places ont été libérées.</p>
        )}
        <Link href="/panier" className="btn lg self-start">
          Retourner au panier
        </Link>
      </MessageRetour>
      <ResumeCommande recap={commande.recap} />
    </div>
  );
}
