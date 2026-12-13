import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { ChargementCartes } from "@/components/ChargementCartes";
import { TotauxCommande } from "@/components/TotauxCommande";
import { lirePanier } from "@/lib/panier";
import { calculerRecapitulatif } from "@/lib/recapitulatif";
import { BoutonPayer } from "./bouton-payer";
import { LignePanierEdition } from "./ligne-panier";

export const metadata: Metadata = { title: "Panier" };

export default function PagePanier() {
  return (
    <section aria-labelledby="titre-panier" className="conteneur py-10">
      <p className="label mb-3 text-[19px]">Votre commande</p>
      <h1 id="titre-panier" className="mb-8 text-[64px] min-[1100px]:text-[88px]">
        Panier
      </h1>
      <Suspense fallback={<ChargementCartes nombre={1} libelle="Chargement du panier…" />}>
        <ContenuPanier />
      </Suspense>
    </section>
  );
}

async function ContenuPanier() {
  await connection();
  const lignes = await lirePanier();

  if (lignes.length === 0) {
    return (
      <div className="card flex flex-col items-start gap-4">
        <p className="m-0">Votre panier est vide.</p>
        <Link href="/evenements" className="btn">
          Voir les combats
        </Link>
      </div>
    );
  }

  const recap = calculerRecapitulatif(lignes);

  return (
    <div className="grid items-start gap-8 min-[1100px]:grid-cols-[2fr_1fr]">
      <ul className="m-0 flex list-none flex-col gap-4 p-0">
        {lignes.map((ligne) => (
          <li key={ligne.eventId}>
            <LignePanierEdition ligne={ligne} />
          </li>
        ))}
      </ul>
      <aside aria-labelledby="titre-recapitulatif" className="card flex flex-col gap-5">
        <h2 id="titre-recapitulatif" className="text-[44px]">
          Récapitulatif
        </h2>
        <TotauxCommande recap={recap} />
        <BoutonPayer />
      </aside>
    </div>
  );
}
