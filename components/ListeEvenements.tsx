import { listerEvenements } from "@/lib/catalogue";
import { CarteEvenement } from "./CarteEvenement";


export async function ListeEvenements({ limite }: { limite?: number }) {
  const evenements = (await listerEvenements()).slice(0, limite);

  if (evenements.length === 0) {
    return (
      <div className="card">
        <p className="m-0">Aucun événement à venir pour le moment. Revenez bientôt !</p>
      </div>
    );
  }

  return (
    <ul className="grille-cartes">
      {evenements.map((evenement) => (
        <li key={evenement.id}>
          <CarteEvenement evenement={evenement} />
        </li>
      ))}
    </ul>
  );
}
