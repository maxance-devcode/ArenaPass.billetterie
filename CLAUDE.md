# CLAUDE.md — ArenaPass billetterie MTL

## Contexte du projet
Billetterie en ligne pour sports de combat et sports de niche à Montréal. Paiement unique par commande, pas d'abonnement. L'utilisateur achète des billets, reçoit un code QR unique et le présente à l'entrée.

Cahier des charges : @docs/cahier-des-charges.md

## Stack
- Next.js 16 (App Router, `cacheComponents` activé), React 19, TypeScript strict
- Tailwind CSS 4, polices @fontsource
- Zod 4 pour la validation, Vitest pour les tests
- PostgreSQL (Neon) avec Prisma
- Paiement : Stripe Checkout hébergé + webhooks signés
- Accès : mode démo CLIENT / ADMIN par cookie `role-demo`. Ce n'est pas une vraie authentification.

## Commandes
- `npm run dev` · `npm run build` · `npm run lint`
- `npm test` après chaque modification
- `npx next typegen` si TypeScript ne trouve plus `PageProps`
- `npx prisma validate` · `npx prisma migrate dev --name <nom>` · `npx prisma db seed`
- `stripe listen --forward-to localhost:3000/api/stripe/webhook` pour tester les webhooks

## Règles métier
- **RM-01** Tous les montants sont des `Int` en cents. Jamais de Float.
- **RM-02** Une commande passe à `PAID` uniquement après un webhook signé.
- **RM-03** Prix et nom de l'événement sont copiés dans `OrderItem` à l'achat.
- **RM-04** TPS 5 % et TVQ 9,975 % calculées sur (sous-total + frais), arrondies taxe par taxe.
- **RM-05** Aucun billet émis si l'événement est complet.
- **RM-06** Remboursement possible jusqu'à 48 h avant l'événement.
- **RM-07** Chaque billet a un QR unique (UUID).
- **RM-08** Webhooks journalisés dans `WebhookEvent` pour éviter le double traitement.
- **RM-09** Une commande `PENDING` de plus de 30 min devient `EXPIRED`. La réservation des places dure 30 min.
- **RM-10** Annulation possible tant que la commande est `PENDING`.
- Frais de service : 1,50 $ + 3 % par billet. Le prix est toujours recalculé côté serveur.

## Interdits
- Ne jamais commiter `.env`, clés Stripe, URL de base de données, mots de passe.
- Ne jamais stocker de données de carte : tout passe par Stripe.
- Ne jamais désactiver la vérification de signature des webhooks.
- Ne jamais marquer une commande payée depuis la page de succès.
- Pas de chaîne libre pour un statut : enum.
- Aucun nouveau paquet npm sans demander. Jamais `git push --force` ni `prisma migrate reset`.
- Jamais `git add .` sans avoir lu `git status`.
- Aucune vraie donnée personnelle dans les seeds ou les tests (adresses `@exemple.ca`).

## Façon de travailler
- Jamais de code sur `main`. Une branche `feature/<ticket>` par fonctionnalité, des commits `type: description`, une Pull Request relue par l'autre membre.
- Les montants se manipulent dans `lib/tarifs.ts` et `lib/recapitulatif.ts` : fonctions pures, testées.
- Validation Zod dans `lib/validation/`, Server Actions dans `app/**/actions.ts`, formulaires avec `useActionState`.
- Avec `cacheComponents`, tout ce qui lit cookies, params ou searchParams va dans un `<Suspense>`.
- Style : variables CSS (thèmes jour et nuit), pas de bordures, palette bordeaux et ocre.

## Protection des secrets
Voir `.claude/settings.json` : lecture de `.env` et `.env.*` interdite à l'agent.
