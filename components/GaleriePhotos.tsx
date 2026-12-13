import Image from "next/image";
import { photosPassees } from "@/lib/photos";

// Défilé horizontal 
export function GaleriePhotos() {
  if (photosPassees.length === 0) return null;

  return (
    <section aria-labelledby="titre-galerie" className="conteneur py-10">
      <h2 id="titre-galerie" className="mb-6 text-[56px]">
        Événements passés
      </h2>
      <ul
        tabIndex={0}
        aria-label="Photos des événements passés, défilement horizontal"
        className="m-0 flex list-none snap-x snap-mandatory gap-6 overflow-x-auto rounded-[var(--r-media)] p-0 pb-4"
      >
        {photosPassees.map((photo) => (
          <li key={photo.src} className="w-[80%] shrink-0 snap-start min-[640px]:w-[45%] min-[1100px]:w-[31%]">
            <figure className="card m-0 flex flex-col gap-3 !p-4">
              <div className="media">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1100px) 30vw, 80vw" />
              </div>
              <figcaption className="muted text-[15px]">{photo.legende}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
