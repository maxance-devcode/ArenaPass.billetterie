import { Suspense } from "react";
import { ChargementCartes } from "@/components/ChargementCartes";
import { GaleriePhotos } from "@/components/GaleriePhotos";
import { Hero } from "@/components/Hero";
import { ListeEvenements } from "@/components/ListeEvenements";

const ETAPES = [
  "Choisis un combat et le nombre de billets.",
  "Vérifie ton récapitulatif : prix, frais, TPS et TVQ.",
  "Paie en ligne : ta place est gardée 30 minutes pendant le paiement.",
];

export default function Accueil() {
  return (
    <>
      <Hero />

      <section aria-labelledby="titre-prochains" className="conteneur py-10">
        <h2 id="titre-prochains" className="mb-6 text-[56px]">
          Prochains événements
        </h2>
        <Suspense fallback={<ChargementCartes />}>
          <ListeEvenements limite={3} />
        </Suspense>
      </section>

      <GaleriePhotos />

      <section id="comment-ca-marche" aria-labelledby="titre-etapes" className="conteneur py-10">
        <div className="card">
          <h2 id="titre-etapes" className="mb-4 text-[56px]">
            Comment ça marche
          </h2>
          <ol className="m-0 flex list-decimal flex-col gap-2 pl-6">
            {ETAPES.map((etape) => (
              <li key={etape}>{etape}</li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
