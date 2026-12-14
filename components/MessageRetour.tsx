import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  etiquette: string;
  titre: string;
  alerte?: boolean;
  children: ReactNode;
};

export function MessageRetour({ etiquette, titre, alerte, children }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <p className="label m-0 text-[19px]">{etiquette}</p>
      <h1 id="titre-retour" className="text-[56px] min-[1100px]:text-[80px]">
        {titre}
      </h1>
      <div role={alerte ? "alert" : "status"} className="flex max-w-[40rem] flex-col gap-4 text-[18px]">
        {children}
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href="/evenements" className="btn secondary">
          Voir les combats
        </Link>
      </div>
    </div>
  );
}
