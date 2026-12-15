# Journal d'utilisation de l'IA —--- ArenaPass - Billetterie

Journal de l'équipe : Claude pour Fabiola (entrées 1 à 10), ChatGPT pour Maxance (entrées 11 à 17).

| # | Date | Membre | Outil | Demande | Gardé | Corrigé / pourquoi | Vérification |
|---|---|---|---|---|---|---|---|
| 1 | 2026-11-24 | Fabiola | Claude | Structurer le cahier des charges | Les 12 sections | | Relu section par section : je peux l'expliquer |
| 2 | 2026-12-05 | Fabiola | Claude | Socle des interfaces | Le découpage en composants | J'ai rejeté tout le style proposé et je l'ai refait avec mon guide : thèmes jour et nuit, mes polices, aucune bordure | Revue dans le navigateur |
| 3 | 2026-12-07 | Fabiola | Claude | Relire le cahier des charges avant de coder | La liste des incohérences à vérifier | Les frais sont par billet, pas par commande, et la grille de prix était fausse (19,49 $ / 31,33 $ / 55,01 $ pour 15 $ / 25 $ / 45 $) : j'ai corrigé le cahier | `lib/tarifs.test.ts`, taxes arrondies une par une |
| 4 | 2026-12-07 | Fabiola | Claude | Panier et validation Zod | Schémas stricts : jamais de prix du formulaire, quantité de 1 à 10 | Le message de limite affichait « dont 0 déjà dans votre panier » avec un panier vide : je l'ai reformulé | Tests Vitest et parcours dans le navigateur |
| 5 | 2026-12-13 | Fabiola | Claude | Copier les fichiers du lot dans mon projet | Les nouveaux fichiers | Deux fichiers existants avaient disparu : je les ai restaurés avec `git restore` | `git status`, `npm test`, `npm run build` |
| 6 | 2026-12-13 | Fabiola | Claude | Pages de retour du paiement et photos | Pages succès et annulation, qui ne passent jamais une commande à `PAID` | Un événement de football est devenu « Tournoi de judo » pour aller avec sa photo ; deux photos montrent des logos : crédits à ajouter au README | Les 8 adresses de test ouvertes dans le navigateur |
| 7 | 2026-12-14 | Fabiola | Claude | Administration : commandes et accès Admin | Rôle vérifié côté serveur, badges de statut | VS Code a réécrit des imports et le build échouait : je les ai corrigés à la main | `npm run build`, `npm test`, rôles Client et Admin, cookie falsifié |
| 8 | 2026-12-14 | Fabiola | Claude | Évaluer une vraie connexion | La comparaison des options et des risques | Je ne l'ai pas retenue : schéma pas prêt, trop peu de temps. Le rôle reste simulé et le README le dit | Comparaison avec le cahier des charges |
| 9 | 2026-12-14 | Fabiola | Claude | Relire le code de Maxance | La relecture de la transaction et du webhook | Cinq points à discuter avec lui, que je n'ai pas modifiés : commande bloquée si Stripe échoue, annulation qui renvoie à un panier vidé, heure d'expiration, `EXPIRED` absent de la base, 500 au lieu de 200 pour un montant incohérent | Lecture seulement : je lance moi-même `npm test`, `npm run lint` et `npm run build` |
| 10 | 2026-12-14 | Fabiola | Claude | Comprendre deux erreurs au démarrage | Les causes : `npm install` et `npx prisma generate` manquants, `DATABASE_URL` absent | J'ai demandé l'URL à Maxance en privé et je l'ai mise seulement dans `.env` | `git status` ne montre pas `.env` |
| 11 | Durant le projet | Maxance | ChatGPT | M'accompagner dans l'organisation du projet | Conseils sur les branches, issues et Pull Requests | Adaptation aux besoins de l'équipe | Vérification sur GitHub |
| 12 | 2026-12-14 | Maxance | ChatGPT | M'aider à comprendre les transactions ACID | Explications et propositions de code | Adaptation à la gestion des réservations | Tests de concurrence |
| 13 | 2026-12-14 | Maxance | ChatGPT | M'accompagner dans l'intégration de Stripe Checkout | Explications et propositions de code | Adaptation à la version de Stripe | Paiements en mode test |
| 14 | 2026-12-14 | Maxance | ChatGPT | M'aider à comprendre les webhooks et l'idempotence | Explications et propositions de code | Correction des incompatibilités avec Next.js | Tests de paiement et de renvoi des webhooks |
| 15 | 2026-12-14 | Maxance | ChatGPT | M'accompagner dans la gestion des commandes expirées | Suggestions de code et de solutions | Adaptation aux différents états des commandes | Tests de restitution des places |
| 16 | 2026-12-14 | Maxance | ChatGPT | M'aider à sécuriser les variables d'environnement | Conseils et documentation | Identification des risques restants | Vérification de Git et audit des dépendances |
| 17 | Durant le projet | Maxance | ChatGPT | M'aider à comprendre et résoudre les erreurs techniques | Explications et propositions de correction | Adaptation aux erreurs rencontrées | Tests et vérifications manuelles |

## Ce que je retiens — Fabiola

- L'IA aide à structurer et à aller plus vite, mais je relis tout.
- Son vocabulaire est trop professionnel : je simplifie.
- Mon style visuel vient de moi.
- Elle ne voit pas mon ordinateur : je montre la sortie de `git status`, du build ou une capture.
- Je n'ai jamais partagé mes clés, mon `.env` ni mon mot de passe Neon.

## Ce que je retiens — Maxance

Tout au long du projet ArenaPass, j'ai utilisé ChatGPT comme un outil d'accompagnement technique et d'apprentissage.

Il m'a permis de mieux comprendre certains concepts techniques, de résoudre des erreurs et de progresser dans le développement de l'application.

J'ai intégré, adapté et testé les propositions de code afin de vérifier leur fonctionnement dans notre projet.

Je retiens que l'IA est un outil utile pour apprendre et gagner du temps, mais qu'il est important de comprendre et de vérifier les solutions proposées avant de les valider.

## Points de vigilance

- Certaines propositions de l'IA ont nécessité des corrections.
- Les vulnérabilités restantes sont documentées.
- Le renouvellement du secret webhook partagé accidentellement reste à confirmer.
- Les solutions proposées par l'IA doivent toujours être vérifiées.
