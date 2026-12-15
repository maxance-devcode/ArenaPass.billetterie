# Journal d'utilisation de l'IA — ArenaPass - Billetterie

Ce journal documente l'utilisation de l'intelligence artificielle comme outil d'accompagnement dans la conception, le développement et la validation du projet ArenaPass.

| # | Date | Membre | Outil | Demande | Gardé | Corrigé / pourquoi | Vérification |
|---|---|---|---|---|---|---|---|
| 1 | 2026-11-24 | Fabiola | Claude | M'aider à structurer le cahier des charges et organiser nos idées de projet | Structure des 12 sections | | J'ai relu chaque section pour m'assurer que je peux l'expliquer |
| 2 | Durant le projet | Maxance | ChatGPT | M'accompagner dans l'organisation du projet | Conseils sur les branches, issues et Pull Requests | Adaptation aux besoins de l'équipe | Vérification sur GitHub |
| 3 | 2026-12-14 | Maxance | ChatGPT | M'aider à comprendre les transactions ACID | Explications et propositions de code | Adaptation à la gestion des réservations | Tests de concurrence |
| 4 | 2026-12-14 | Maxance | ChatGPT | M'accompagner dans l'intégration de Stripe Checkout | Explications et propositions de code | Adaptation à la version de Stripe | Paiements en mode test |
| 5 | 2026-12-14 | Maxance | ChatGPT | M'aider à comprendre les webhooks et l'idempotence | Explications et propositions de code | Correction des incompatibilités avec Next.js | Tests de paiement et de renvoi des webhooks |
| 6 | 2026-12-14 | Maxance | ChatGPT | M'accompagner dans la gestion des commandes expirées | Suggestions de code et de solutions | Adaptation aux différents états des commandes | Tests de restitution des places |
| 7 | 2026-12-14 | Maxance | ChatGPT | M'aider à sécuriser les variables d'environnement | Conseils et documentation | Identification des risques restants | Vérification de Git et audit des dépendances |
| 8 | Durant le projet | Maxance | ChatGPT | M'aider à comprendre et résoudre les erreurs techniques | Explications et propositions de correction | Adaptation aux erreurs rencontrées | Tests et vérifications manuelles |

## Ce que je retiens — Fabiola

- Claude est utile pour la structure et pour accélérer, mais il faut tout relire.
- Il a tendance à utiliser un vocabulaire trop professionnel, j'ai dû simplifier.
- Je n'ai jamais partagé mes clés, mon `.env` ou mon vrai mot de passe Neon avec l'outil.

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