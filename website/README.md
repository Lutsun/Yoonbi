# Site officiel YOONBI

Le site vitrine de Yoonbi : une page unique (React, Vite, Tailwind CSS,
Lucide), indépendante de l'application mobile (`../app`) et de la console
d'administration (`../admin`).

Il reprend l'identité de l'application : le vert de la marque, le noir et le
blanc, les couleurs des réseaux telles que l'app les affiche (BRT, Dakar Dem
Dikk, Tata AFTU, TER), les polices Sora et Inter, le mot-symbole « Yoon » en
vert et « bi » dans la couleur du texte, un thème clair et un thème sombre.
Le site reste sobre : pas d'effet au défilement, seulement un léger fondu à l'apparition des sections, désactivé si le visiteur a demandé moins de mouvement.
L'affiche officielle est dans `src/assets/images`.

Les écrans montrés dans les téléphones sont de vraies captures de
l'application, en clair et en sombre (`src/assets/screenshots`, listées dans
`src/config/screens.ts`).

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

## En ligne

Le site est publié sur https://yoonbi-site.vercel.app (projet Vercel
« yoonbi-site », sans déploiement automatique depuis GitHub).

## Publier sur Vercel

Créer un projet Vercel avec `website` comme dossier racine (Root Directory),
préréglage Vite, puis publier. Ou depuis ce dossier :

```bash
npx vercel --prod
```
