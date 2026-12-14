import type { Metadata } from "next";
import { Suspense } from "react";
import { listerEvenements } from "@/lib/catalogue";
import { formaterCents } from "@/lib/format";
import { calculerPrixBillet } from "@/lib/tarifs";

export const metadata: Metadata = { title: "Tarifs" };

export default function PageTarifs() {
  return (
    <section aria-labelledby="titre-tarifs" className="conteneur py-10">
      <p className="label mb-3 text-[19px]">Paiement unique, aucun abonnement</p>
      <h1 id="titre-tarifs" className="mb-4 text-[64px] min-[1100px]:text-[88px]">
        Tarifs
      </h1>
      <p className="muted mb-8 max-w-[40rem] text-[18px]">
        Frais de service : 1,50 $ + 3 % par billet. TPS de 5 % et TVQ de 9,975 % appliquées sur le prix
        et les frais. Le total par billet est affiché ci-dessous, avant même d&apos;ajouter au panier.
      </p>
      <Suspense fallback={<div className="squelette" role="status" aria-label="Chargement des tarifs" />}>
        <TableauTarifs />
      </Suspense>
    </section>
  );
}

async function TableauTarifs() {
  const evenements = await listerEvenements();

  if (evenements.length === 0) {
    return (
      <div className="card">
        <p className="m-0">Aucun tarif à afficher pour le moment.</p>
      </div>
    );
  }

  return (
    <div className="card !p-4 min-[640px]:!p-6">
      <div tabIndex={0} role="region" aria-label="Tableau des tarifs, défilement horizontal" className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <caption className="sr-only">Prix des billets par événement, avant et après frais et taxes</caption>
          <thead>
            <tr className="label">
              <th scope="col" className="p-3 font-[600]">Événement</th>
              <th scope="col" className="p-3 text-right font-[600]">Prix</th>
              <th scope="col" className="p-3 text-right font-[600]">Frais</th>
              <th scope="col" className="p-3 text-right font-[600]">TPS</th>
              <th scope="col" className="p-3 text-right font-[600]">TVQ</th>
              <th scope="col" className="p-3 text-right font-[600]">Total par billet</th>
            </tr>
          </thead>
          <tbody>
            {evenements.map((evenement) => {
              const prix = calculerPrixBillet(evenement.prixCents);
              return (
                <tr key={evenement.id} className="odd:bg-[var(--surface-2)]">
                  <th scope="row" className="rounded-l-[var(--r-field)] p-3 font-[400]">{evenement.titre}</th>
                  <td className="p-3 text-right">{formaterCents(prix.prixCents)}</td>
                  <td className="p-3 text-right">{formaterCents(prix.fraisCents)}</td>
                  <td className="p-3 text-right">{formaterCents(prix.tpsCents)}</td>
                  <td className="p-3 text-right">{formaterCents(prix.tvqCents)}</td>
                  <td className="rounded-r-[var(--r-field)] p-3 text-right font-bold">{formaterCents(prix.totalCents)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
