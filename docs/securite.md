# Sécurité — ArenaPass

## Protection des secrets

- Les variables sensibles sont stockées dans .env.
- Le fichier .env est exclu de Git.
- Le fichier .env.example ne contient aucun secret.
- Aucun commit du fichier .env n'a été détecté.
- Stripe fonctionne en mode test.
- La signature des webhooks Stripe est vérifiée.
- Les événements Stripe sont traités de manière idempotente.
- Les montants sont calculés côté serveur.

## Audit des dépendances

- 7 vulnérabilités détectées par npm audit.
- 4 vulnérabilités élevées dans l'audit de production.
- Les mises à jour majeures de Prisma et Vitest
  sont reportées pour éviter les incompatibilités.

## Limites

- Les vulnérabilités détectées restent à corriger.
- Les rôles CLIENT et ADMIN sont simulés.
- L'application est destinée à une démonstration scolaire
  et non à une mise en production réelle.