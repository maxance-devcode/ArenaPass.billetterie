import Image from "next/image";
import Link from "next/link";
import { formaterCents, formaterDateHeure } from "@/lib/format";
import type { EvenementCatalogue } from "@/lib/types";

export function CarteEvenement({ evenement }: { evenement: EvenementCatalogue }) {
  const complet = evenement.placesRestantes <= 0;

  return (
    <article className="card flex h-full flex-col gap-4">
      <div className="media">
        {evenement.imageUrl ? (
          <Image
            src={evenement.imageUrl}
            alt={`Photo de l'événement : ${evenement.titre}`}
            fill
            sizes="(min-width: 1100px) 30vw, (min-width: 640px) 45vw, 90vw"
          />
        ) : (
          <p className="titre m-0 grid h-full place-items-center text-[44px]" aria-hidden="true">
            {evenement.sport}
          </p>
        )}
      </div>
      <p className="label m-0">
        <time dateTime={evenement.dateDebut.toISOString()}>{formaterDateHeure(evenement.dateDebut)}</time>
      </p>
      <h3 className="text-[44px]">
        <Link href={`/evenements/${evenement.id}`} className="rounded-[10px] hover:text-[var(--label)]">
          {evenement.titre}
        </Link>
      </h3>
      <p className="muted m-0 text-[15px]">
        {evenement.lieu} · {complet ? "Complet" : `${evenement.placesRestantes} places`}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        <p className="muted m-0 text-[15px]">À partir de {formaterCents(evenement.prixCents)}</p>
        {complet ? (
          <button type="button" className="btn" disabled>
            Complet
          </button>
        ) : (
          <Link href={`/evenements/${evenement.id}`} className="btn">
            Acheter
          </Link>
        )}
      </div>
    </article>
  );
}
