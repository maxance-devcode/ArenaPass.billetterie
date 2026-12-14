import Link from "next/link";
import { NavLien } from "./NavLien";
import { BoutonTheme } from "./BoutonTheme";
import { Suspense } from "react";
import { LienAdmin } from "./LienAdmin";


export function EnTete() {
  return (
    <header className="conteneur flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
      <Link href="/" aria-label="ArenaPass, accueil" className="titre rounded-[10px] text-[46px]">
        ArenaPass
      </Link>
      <nav aria-label="Navigation principale">
        <ul className="m-0 flex list-none flex-wrap items-center gap-x-4 p-0">
          <li><NavLien href="/evenements">Combats</NavLien></li>
          <li><NavLien href="/tarifs">Tarifs</NavLien></li>
          <li><NavLien href="/panier">Panier</NavLien></li>
          <Suspense fallback={null}> <LienAdmin /> </Suspense>

          <li><BoutonTheme /></li>
        </ul>
      </nav>
    </header>
  );
}
