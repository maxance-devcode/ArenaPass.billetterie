import type { Metadata } from "next";
import { Suspense } from "react";
import { BadgeStatut } from "@/components/BadgeStatut";
import { ChargementCartes } from "@/components/ChargementCartes";
import { MessageRetour } from "@/components/MessageRetour";
import { listerCommandes, resumerCommandes } from "@/lib/commandes-admin";
import { formaterCents, formaterDateHeure } from "@/lib/format";
import { estAdmin } from "@/lib/utilisateur";

export const metadata: Metadata = { title: "Administration" };

export default function PageAdmin() {
  return (
    <section aria-labelledby="titre-admin" className="conteneur py-10">
      <Suspense fallback={<ChargementCartes nombre={1} libelle="Chargement de l'administration…" />}>
        <ContenuAdmin />
      </Suspense>
    </section>
  );
}

async function ContenuAdmin() {
  if (!(await estAdmin())) {
    return (
      <MessageRetour etiquette="Administration" titre="Accès refusé" alerte>
        <p className="m-0">Cette page est réservée aux administrateurs. Choisissez le rôle Admin dans le pied de page.</p>
      </MessageRetour>
    );
  }

  const commandes = await listerCommandes();
  const resume = resumerCommandes(commandes);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="label mb-3 text-[19px]">Administration</p>
        <h1 id="titre-admin" className="text-[64px] min-[1100px]:text-[88px]">
          Commandes
        </h1>
      </div>

      <dl className="m-0 grid gap-4 min-[640px]:grid-cols-3">
        <div className="card">
          <dt className="label">Commandes</dt>
          <dd className="titre m-0 text-[48px]">{commandes.length}</dd>
        </div>
        <div className="card">
          <dt className="label">Payées</dt>
          <dd className="titre m-0 text-[48px]">{resume.parStatut.PAID}</dd>
        </div>
        <div className="card">
          <dt className="label">Revenu encaissé</dt>
          <dd className="titre m-0 text-[48px]">{formaterCents(resume.revenuPayeCents)}</dd>
        </div>
      </dl>

      <div className="card overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Liste des commandes, de la plus récente à la plus ancienne</caption>
          <thead>
            <tr className="label">
              <th scope="col" className="px-3 py-3">Commande</th>
              <th scope="col" className="px-3 py-3">Courriel</th>
              <th scope="col" className="px-3 py-3">Statut</th>
              <th scope="col" className="px-3 py-3 text-right">Total</th>
              <th scope="col" className="px-3 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {commandes.map((commande) => (
              <tr key={commande.id} className="odd:bg-[var(--surface-2)]">
                <th scope="row" className="px-3 py-3 font-normal">{commande.id}</th>
                <td className="px-3 py-3">{commande.email}</td>
                <td className="px-3 py-3"><BadgeStatut statut={commande.status} /></td>
                <td className="px-3 py-3 text-right">{formaterCents(commande.totalCents)}</td>
                <td className="px-3 py-3">{formaterDateHeure(commande.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
