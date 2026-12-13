"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";

const CLASSES =
  "rounded-[10px] px-2 py-1 font-[600] uppercase tracking-[0.05em] hover:text-[var(--label)] aria-[current=page]:text-[var(--label)]";
const STYLE = { fontFamily: '"Chakra Petch", sans-serif', fontSize: 17 };

type Props = { href: string; children: ReactNode };

// Suspense affiche
export function NavLien({ href, children }: Props) {
  return (
    <Suspense
      fallback={
        <Link href={href} className={CLASSES} style={STYLE}>
          {children}
        </Link>
      }
    >
      <NavLienActif href={href}>{children}</NavLienActif>
    </Suspense>
  );
}

function NavLienActif({ href, children }: Props) {
  const chemin = usePathname();
  const actif = chemin.startsWith(href);

  return (
    <Link href={href} aria-current={actif ? "page" : undefined} className={CLASSES} style={STYLE}>
      {children}
    </Link>
  );
}
