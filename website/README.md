# Site officiel YOONBI

Le site vitrine de YOONBI : une page unique (React, Vite, Tailwind CSS,
Framer Motion, Lucide), indépendante de l'application mobile (`../app`) et de
la console d'administration (`../admin`).

Les écrans montrés dans les téléphones sont de vraies captures de
l'application (`src/assets/screenshots`). Le tracé vert du héros est la ligne
BRT B1 réelle, tirée de la base Yoonbi (`src/data/b1Route.ts`).

## Adresse de l'application

Tous les boutons « Essayer YOONBI » et le QR code ouvrent la même adresse,
lue dans `src/config/appConfig.ts` depuis la variable `VITE_APP_URL` :

- en local et en production, elle est définie dans `.env.development` et
  `.env.production` (`https://yoonbi-app.vercel.app`) ;
- sur Vercel, une variable d'environnement `VITE_APP_URL` la remplace ;
- sans adresse, les boutons pointent vers `#` et le QR code est masqué.

`VITE_CONTACT_EMAIL` (facultatif) affiche une adresse de contact dans le pied
de page.

## Lancer le site

```bash
cd website
npm install
npm run dev
```

## Publier sur Vercel

Créer un projet Vercel avec `website` comme dossier racine (Root Directory),
préréglage Vite, puis publier. Ou depuis ce dossier :

```bash
npx vercel --prod
```
