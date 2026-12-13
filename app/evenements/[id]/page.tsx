import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ZoneAchat } from "@/components/ZoneAchat";
import { trouverEvenement } from "@/lib/catalogue";
import { formaterDateHeure } from "@/lib/format";
import { idEvenementSchema } from "@/lib/validation/evenement";

export const metadata: Metadata = { title: "Détail de l'événement" };

type Props = { params: Promise<{ id: string }> };

export default function PageDetailEvenement({ params }: Props) {
  return (
    <div className="conteneur py-10">
      <Suspense fallback={<div className="squelette" role="status" aria-label="Chargement de l'événement" />}>
        <DetailEvenement params={params} />
      </Suspense>
    </div>
  );
}

async function DetailEvenement({ params }: Props) {
  const { id } = await params;

  // Le paramètre d'URL vient du client : on le valide avant de l'utiliser.
  const resultat = idEvenementSchema.safeParse(id);
  if (!resultat.success) notFound();

  const evenement = await trouverEvenement(resultat.data);
  if (!evenement) notFound();

  return (
    <article aria-labelledby="titre-evenement" className="grid items-start gap-8 min-[1100px]:grid-cols-[2fr_1fr]">
      <div className="flex flex-col gap-5">
        <p className="label m-0 text-[19px]">
          <time dateTime={evenement.dateDebut.toISOString()}>{formaterDateHeure(evenement.dateDebut)}</time>
          {" · "}
          {evenement.lieu}
        </p>
        <h1 id="titre-evenement" className="text-[64px] min-[1100px]:text-[88px]">
          {evenement.titre}
        </h1>
        {evenement.imageUrl && (
          <div className="media">
            <Image
              src={evenement.imageUrl}
              alt={`Photo de l'événement : ${evenement.titre}`}
              fill
              priority
              sizes="(min-width: 1100px) 60vw, 100vw"
            />
          </div>
        )}
        <p className="m-0 max-w-[40rem] text-[18px]">{evenement.description}</p>
      </div>
      <ZoneAchat evenement={evenement} />
    </article>
  );
}
