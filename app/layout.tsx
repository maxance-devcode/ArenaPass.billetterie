import type { Metadata } from "next";
import "@fontsource/alumni-sans/900.css";
import "@fontsource/chakra-petch/600.css";
import "@fontsource/ibm-plex-sans/400.css";
import "./globals.css";
import { EnTete } from "@/components/EnTete";
import { PiedDePage } from "@/components/PiedDePage";

export const metadata: Metadata = {
  title: { default: "ArenaPass", template: "%s · ArenaPass" },
  description: "Billets de combats et de sports de niche à Montréal. Paiement unique, aucun abonnement.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (

        <html lang="fr-CA" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>
        <a href="#contenu" className="btn lien-evitement">
          Passer au contenu
        </a>
        <EnTete />
        <main id="contenu">{children}</main>
        <PiedDePage />
      </body>
    </html>
  );
}
