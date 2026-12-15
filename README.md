# ArenaPass - Billetterie

## Présentation du projet

ArenaPass est un site web de billetterie en ligne permettant
aux utilisateurs de découvrir des événements sportifs,
notamment des sports de niche, et d'acheter leurs billets
directement sur la plateforme.

L'objectif du projet est de faciliter l'accès aux événements
sportifs moins médiatisés grâce à une plateforme simple,
accessible et intuitive.

Paiement unique par billet, sans abonnement. Frais de service : 1,50 $ + 3 % par billet, puis TPS (5 %) et TVQ (9,975 %).

## Membres de l'équipe

- Maxance Zeka : back-end, base de données, paiement, stripe checkout, webhook, transactions, tests. 
- Fabiola Sainvry : interfaces, panier, validation des formulaires, pages de retour du paiement, administration

## État du projet

| Partie | État |
|---|---|
| Catalogue, détail des événements, tarifs, thème jour et nuit | Fait |
| Panier (ajout, modification, retrait) et récapitulatif avec taxes | Fait, panier enregistré en base |
| Validation Zod du panier (messages en français) | Fait |
| Pages de retour du paiement (succès, annulation) | Faites, elles lisent la commande en base |
| Administration : liste des commandes, accès réservé au rôle Admin | Faite, la liste vient de la base |
| Base de données PostgreSQL (Neon) : schéma Prisma, migration, seed | Fait |
| Création de la commande en transaction, réservation des places, test de concurrence | Fait |
| Stripe Checkout (mode test) et redirection depuis « Payer » | Fait |
| Webhook signé, idempotence (`WebhookEvent`), passage à `PAID`, génération des billets | Fait |
| Annulation d'une commande expirée (événement `checkout.session.expired` : commande annulée, places rendues) | Fait |
| Script de récupération des commandes expirées | En cours de revue (Maxance) |
| Tests du webhook (signature, doublon, expiration) | Faits |

Le rôle Client ou Admin est **simulé** : un bouton en bas de page garde le choix dans un cookie. Il n'y a pas de vraie connexion, donc n'importe qui peut se choisir Admin. La page `/admin` vérifie quand même le rôle côté serveur. Une vraie authentification fait partie des améliorations possibles.

## Installation

Prérequis : Node.js (LTS) et Git.

```bash
git clone https://github.com/maxance-devcode/ArenaPass.billetterie.git
cd ArenaPass.billetterie
npm install
cp .env.example .env
```

Renseigner dans `.env` : `DATABASE_URL` (base PostgreSQL de test), `NEXT_PUBLIC_APP_URL` (`http://localhost:3000`), et pour le paiement `STRIPE_SECRET_KEY` (clé de test `sk_test_`) et `STRIPE_WEBHOOK_SECRET`. Ne jamais commiter `.env` ni les clés Stripe.

```bash
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Le site s'ouvre sur http://localhost:3000.

### Tester le paiement et le webhook en local

Dans un deuxième terminal, avec la Stripe CLI (`stripe login` une fois, en mode test) :

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copier le `whsec_…` affiché dans `STRIPE_WEBHOOK_SECRET` de `.env`, puis **redémarrer** `npm run dev`. La route du webhook est `app/api/stripe/webhook/route.ts`.

## Comptes de test

Aucun compte à créer. Le rôle se choisit avec les boutons **Client** et **Admin** en bas de chaque page. Ils correspondent aux deux utilisateurs de démonstration du seed (`client@arenapass.test` et `admin@arenapass.test`).

## Démonstration en 9 étapes

1. Ouvrir `/` : l'accueil suit le thème clair ou sombre du système.
2. Ouvrir `/evenements` : le catalogue avec photos. Les six événements ont une photo.
3. Ouvrir « Gala de boxe amateur ».
4. Entrer la quantité `0` puis cliquer sur « Ajouter au panier » : un message d'erreur en français s'affiche sous le champ. Entrer `2` : le message de succès apparaît.
5. Ajouter 1 billet du « Tournoi de jiu-jitsu ».
6. Ouvrir `/panier` : modifier une quantité, retirer une ligne. Pour 2 × 45 $ + 1 × 15 $, le total est de 129,52 $ (sous-total 105,00 $, frais 7,65 $, TPS 5,63 $, TVQ 11,24 $).
7. Cliquer sur « Payer » : la commande est créée en transaction (places réservées 30 minutes, panier vidé), puis redirection vers Stripe Checkout en mode test. Payer avec la carte de test `4242 4242 4242 4242`, une date d'expiration future et un code de sécurité quelconque.
8. Retour sur `/paiement/succes?session_id=…` : « en attente de confirmation » tant que le webhook n'a pas confirmé, puis « confirmé » une fois la commande `PAID`. Les billets (un code QR unique par billet) sont enregistrés dans la table `Ticket`. Un clic sur « retour » chez Stripe mène à `/paiement/annule?commande=…`, qui affiche l'heure limite de la réservation. Dans `/admin`, la commande apparaît avec son statut.
9. Ouvrir `/admin` : accès refusé. Cliquer sur **Admin** en bas de page : la liste des commandes apparaît. Revenir à **Client** : l'accès est refusé de nouveau.

## Captures d'écran

| | |
|---|---|
| ![Accueil, thème clair](docs/captures/01-accueil-jour.png) | ![Catalogue](docs/captures/02-catalogue-jour.png) |
| ![Erreur de validation de la quantité](docs/captures/03-erreur-validation-quantite.png) | ![Panier et récapitulatif](docs/captures/04-panier-recapitulatif.png) |
| ![Paiement en attente de confirmation](docs/captures/05-paiement-en-attente-nuit.png) | ![Paiement annulé](docs/captures/06-paiement-annule-nuit.png) |
| ![Admin, accès refusé](docs/captures/07-admin-acces-refuse-nuit.png) | ![Admin, commandes](docs/captures/08-admin-commandes-nuit.png) |

## Tests et vérifications

```bash
npm test        # Vitest
npm run lint
npm run build
```

Les tests de Prisma et de Stripe utilisent des doublures : aucune base ni clé n'est nécessaire pour `npm test`. Les tests du webhook couvrent l'absence de secret, l'en-tête manquant, la signature invalide, le mode production refusé, les événements ignorés, le passage à `PAID` avec un billet unique par place, un événement reçu deux fois  et l'annulation avec retour des places. L'alias `@/` de Next est déclaré dans `vitest.config.ts`.

## Test de concurrence

Commande :

```bash
npx tsx --env-file=.env scripts/essai-concurrence.ts
```

Résultats du 14 décembre 2026  : 20 tentatives simultanées pour 5 places, 5 réservations réussies, 15 refusées, 0 place restante, aucune survente.

Résultats du paiement de bout en bout  : 2 paiements, 2 commandes `PAID`, 4 billets générés, aucun doublon après le renvoi du même webhook.

## Règles importantes

- Les montants sont toujours en cents . Le prix vient du serveur, jamais du navigateur.
- Les taxes sont calculées taxe par taxe, avec un arrondi pour chacune.
- La page de succès n'affirme jamais qu'une commande est payée : seule la confirmation signée de Stripe  la fait passer à `PAID`. Chaque événement n'est traité qu'une fois et les montants sont comparés à ceux de la commande.
- Aucune donnée personnelle réelle : adresses `@exemple.ca` seulement.

## Limites connues et améliorations futures

- Le rôle Client ou Admin est simulé par un cookie : pas de vraie connexion. Une authentification réelle est la première amélioration prévue.
- Le panier est vidé à la création de la commande. Si le client abandonne chez Stripe, les places sont rendues à l'expiration de la session, mais le panier n'est pas restauré.
- Une commande non payée passe au statut `CANCELED` à l'expiration.
- Les billets sont enregistrés en base avec un code QR unique ; il n'y a pas encore de page " Mes billets ", de courriel de confirmation ni de remboursement.
- L'ajout, la modification et la suppression d'événements par l'administrateur ne sont pas faits.
- Le déploiement sur Vercel n'est pas fait : le site se lance en local.

## Crédits des images

Les photos de `public/evenements/` : **source et licence à compléter** .

## Documentation

- [Cahier des charges](docs/cahier-des-charges.md)
- [Diagramme de classes](docs/classes.md)
- [Maquettes](docs/maquettes/)
- [Journal d'utilisation de l'IA](docs/journal-ia.md)
