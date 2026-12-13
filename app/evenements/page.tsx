import type { Metadata } from "next";
import { Suspense } from "react";
import { ChargementCartes } from "@/components/ChargementCartes";
import { ListeEvenements } from "@/components/ListeEvenements";

export const metadata: Metadata = { title: "Combats" };

export default function PageEvenements() {
  return (
    <section aria-labelledby="titre-combats" className="conteneur py-10">
      <p className="label mb-3 text-[19px]">Tous les événements</p>
      <h1 id="titre-combats" className="mb-8 text-[64px] min-[1100px]:text-[88px]">
        Les combats à venir
      </h1>
      <Suspense fallback={<ChargementCartes />}>
        <ListeEvenements />
      </Suspense>
    </section>
  );
}
