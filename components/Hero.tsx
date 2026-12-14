import Image from "next/image";
import Link from "next/link";

// Les deux images sont échangées selon le thème.
export function Hero() {
  return (
    <section aria-labelledby="titre-hero" className="conteneur grid items-center gap-10 py-10 min-[1100px]:grid-cols-2 min-[1100px]:py-16">
      <div>
        <p className="label mb-4 text-[19px]">Billets de combats · Montréal</p>
        <h1 id="titre-hero" className="text-[64px] min-[640px]:text-[88px] min-[1100px]:text-[104px]">
          Ta place au bord du ring
        </h1>
        <p className="muted mt-6 max-w-[34rem] text-[18px]">
          Paiement unique, aucun abonnement. Choisis ton combat et ta quantité de billets, paie en ligne,
          puis retrouve ta commande confirmée.
        </p>
        <div className="mt-8 flex flex-col gap-3 min-[640px]:flex-row">
          <Link href="/evenements" className="btn lg text-center">
            Voir les combats
          </Link>
          <a href="#comment-ca-marche" className="btn lg secondary text-center">
            Comment ça marche
          </a>
        </div>
      </div>
      <div>
        <Image
          src="/brand/colisee-jour.webp"
          alt="Logo ArenaPass : le Colisée dont l'arche centrale est un billet"
          width={698}
          height={490}
          priority
          className="logo-day mx-auto h-auto w-full max-w-[440px]"
        />
        <Image
          src="/brand/colisee-nuit.webp"
          alt="Logo ArenaPass : le Colisée dont l'arche centrale est un billet"
          width={900}
          height={632}
          priority
          className="logo-night mx-auto h-auto w-full max-w-[440px]"
        />
      </div>
    </section>
  );
}
