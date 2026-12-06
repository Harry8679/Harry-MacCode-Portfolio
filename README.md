# Portfolio — Next.js

## Lancer en local
1. Installer Node.js 20 ou plus récent.
2. `npm install`
3. `npm run dev` puis ouvrir http://localhost:3000

## Personnaliser
Toutes les données sont dans `src/data/` (pas de base de données) :
- `profile.ts` : identité, contact, stats, stack, formations
- `parcours.ts` : parcours académique et professionnel
- `projects.ts` : entreprises et projets (ajouter un bloc pour un nouveau projet)
- `books.ts` : livres et liens Amazon

Cherche les `TODO` pour savoir ce qui reste à compléter.

## Mettre en ligne (Vercel, gratuit)
1. Pousser le projet sur GitHub.
2. Sur vercel.com, importer le dépôt : le déploiement est automatique.
3. Renseigner `siteUrl` dans `profile.ts` avec l'URL finale, puis regénérer le QR code de la page Contact.
