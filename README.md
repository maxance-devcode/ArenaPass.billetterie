# ArenaPass - Billetterie

## Présentation du projet

ArenaPass est un site web de billetterie en ligne permettant
aux utilisateurs de découvrir des événements sportifs,
notamment des sports de niche, et d'acheter leurs billets
directement sur la plateforme.

L'objectif du projet est de faciliter l'accès aux événements
sportifs moins médiatisés grâce à une plateforme simple,
accessible et intuitive.

## Membres de l'équipe

- Maxance Zeka
- Fabiola Sainvry

## Documentation

- [Cahier des charges](docs/cahier-des-charges.md)
- [Diagramme de classes](docs/classes.md)
- [Maquettes](docs/maquettes/)
- [Journal d'utilisation de l'IA](docs/journal-ia.md)

## Test de concurrence

Commande :
npx tsx --env-file=.env scripts/essai-concurrence.ts

Résultats du 14 décembre 2026 :

- Tentatives simultanées : 20
- Places disponibles initialement : 5
- Réservations réussies : 5
- Réservations refusées : 15
- Places restantes : 0
- Survente détectée : aucune

Le test confirme la cohérence du stock lors
de réservations concurrentes.