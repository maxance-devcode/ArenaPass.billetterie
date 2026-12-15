# Journal d'utilisation de l'IA —--- ArenaPass - Billetterie

Ce journal documente comment Claude a été utilisé pour construire le cahier des charges, puis les interfaces du site.

| # | Date | Membre | Outil | Demande | Gardé | Corrigé / pourquoi | Vérification |
|---|---|---|---|---|---|---|---|
| 1 | 2026-11-24 | Fabiola | Claude  | M'aider à structurer le cahier des charges et organiniser notre idée des idées de projet | aider à structure des 12 sections | | J'ai relu chaque section pour m'assurer que je peux l'expliquer |
| 2 | 2026-12-5 | Fabiola | Claude | Générer le socle des interfaces  | Le découpage en composants et en lots de travail | J'ai rejeté tout le style proposé  et je l'ai refait à partir de mon propre guide de style : thèmes jour et nuit, polices choisies, pas de bordures | Revue visuelle dans le navigateur, puis la version suivante a été construite sur mon guide |
| 3 | 2026-12-7 | Fabiola | Claude | Relire le cahier des charges avant de coder | La liste des incohérences à vérifier | Les frais de service sont facturés par billet et non par commande, et la grille de prix était fausse (19,49 $ / 31,33 $ / 55,01 $ pour 15 $ / 25 $ / 45 $). Le cahier a été corrigé | Tests unitaires du calcul des frais et des taxes (`lib/tarifs.test.ts`), taxes arrondies une par une |
| 4 | 2026-12-7 | Fabiola | Claude | Panier et validation Zod : actions serveur, schémas, messages d'erreur en français | Schémas stricts : le prix n'est jamais accepté depuis le formulaire, quantité de 1 à 10 | Un message de limite affichait " dont 0 déjà dans votre panier " quand le panier était vide ; reformulé | Tests Vitest et parcours complet dans le navigateur  |
| 5 | 2026-12-13 | Fabiola | Claude | Copier les fichiers du lot dans mon projet | Les nouveaux fichiers du lot | En copiant le lot, deux fichiers existants  ont disparu ; je les ai restaurés avec `git restore` | `git status` avant le commit, puis `npm test` et `npm run build` |
| 6 | 2026-12-13 | Fabiola | Claude | Pages de retour du paiement et photos des événements | Pages succès et annulation sans jamais passer une commande à `PAID`, associations photo-événement | Un événement de football est devenu " Tournoi de judo " pour correspondre à une photo ; deux photos montrent des logos de marques, une ligne de crédits est à ajouter au README | Les 8 adresses de test ouvertes dans le navigateur |
| 7 | 2026-12-14 | Fabiola | Claude | Administration : liste des commandes et accès réservé au rôle Admin | Vérification du rôle côté serveur, tableau accessible avec badges de statut | VS Code a réécrit des imports et le build échouait ; corrigés à la main | `npm run build`, `npm test` et essai des rôles Client et Admin, y compris avec un cookie falsifié |
| 8 | 2026-12-14 | Fabiola | Claude | Évaluer une vraie connexion | La comparaison des options et des risques | Je n'ai pas gardé la connexion réelle : le schéma de la base n'était pas encore disponible et il restait trop peu de temps. Le rôle reste simulé et c'est écrit dans le README | Comparaison avec le cahier des charges  |
| 9 | 2026-12-14 | Fabiola | Claude | Relire le code de Maxance  et dire ce qui reste à faire | La relecture de la transaction de commande et du webhook  | Cinq points à discuter avec Maxance, que je n'ai pas modifiés moi-même : commande bloquée si la session Stripe échoue, page d'annulation qui renvoie à un panier déjà vidé, heure d'expiration de la session, statut `EXPIRED` absent de la base, réponse 500 plutôt que 200 pour un montant incohérent | Lecture du code seulement : Claude n'a pas pu lancer le build ni les tests, c'est moi qui lance `npm test`, `npm run lint` et `npm run build` |
| 10 | 2026-12-14 | Fabiola | Claude | Comprendre deux erreurs au démarrage après la fusion de la base de données | L'explication des causes : `npm install` et `npx prisma generate` manquants, puis `DATABASE_URL` absent de mon `.env` | J'ai demandé l'URL de la base à Maxance en privé et je l'ai mise seulement dans `.env` ; je ne l'ai pas montrée à l'outil | Le site démarre et le catalogue s'affiche ; `git status` ne montre pas `.env` |

## Ce que je retiens

- Claude est utile pour la structure et pour accélérer, mais il faut tout relire.
- Il a tendance à utiliser un vocabulaire trop professionnel, j'ai dû simplifie.
- Mon style visuel est venue de moi .
- Il ne voit pas mon ordinateur : je dois lui montrer la sortie de `git status`, du build ou une capture d'écran pour qu'il trouve la vraie cause d'une erreur.
- Je n'ai jamais partagé mes clés, mon `.env` ou mon vrai mot de passe Neon avec l'outil.
