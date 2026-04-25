# NovaStyle

Boutique mode premium en WhatsApp Commerce, construite avec Next.js 14, React et Tailwind CSS.

## Stack

- Next.js 14 App Router
- React 18
- Tailwind CSS
- Donnees produits mockees en JSON
- Tunnel de conversion unique : menu -> collection -> produit -> taille -> WhatsApp

## Lancer le projet

```bash
npm.cmd install
npm.cmd run dev
```

Le site sera disponible sur [http://localhost:3000](http://localhost:3000).

## Images locales

Le design est prepare pour des assets locaux remplaçables uniquement. Placez vos images dans :

- `public/images/hero.jpg`
- `public/images/tissus/`
- `public/images/ensembles/`
- `public/images/accessoires/`
- `public/images/nouveautes/`

Si un fichier est absent, le site affiche automatiquement un placeholder propre en Tailwind a la place.

## Capacite images

Le site peut contenir sans probleme jusqu'a 55 photos locales, a condition de respecter des fichiers prepares pour le web.

Recommandations pratiques :

- format : `webp`, `avif` ou `jpg` optimise
- largeur max utile : entre `1600px` et `2200px`
- poids cible par image : `150 KB` a `400 KB`
- hero image : essayez de rester sous `500 KB`
- evitez d'importer des originaux bruts de plusieurs Mo depuis un smartphone

Le projet utilise deja :

- `next/image` pour redimensionner et servir des versions adaptees
- chargement paresseux pour les images non prioritaires
- cache image Next.js
- previews limites sur `/collections` pour eviter de charger trop d'images sur une seule page

## Variables d'environnement

Copiez `.env.example` en `.env.local` puis renseignez :

```bash
NEXT_PUBLIC_SITE_URL=https://votre-domaine.com
```

Cette URL est utilisee pour :

- les URLs canoniques
- les metadonnees Open Graph et Twitter
- `robots.txt`
- `sitemap.xml`

## Build production

```bash
npm.cmd run build
npm.cmd run start
```

## Si Next affiche un chunk manquant

Si vous voyez une erreur du type `Cannot find module './948.js'` dans `.next/server/webpack-runtime.js`, le probleme vient en general d'un cache `.next` de dev devenu incoherent.

Relancez avec un reset propre :

```bash
npm.cmd run dev:reset
```

Ou pour une build propre :

```bash
npm.cmd run build:reset
```

## Deploiement Vercel

1. Importez le projet dans Vercel.
2. Gardez le framework `Next.js` detecte automatiquement.
3. Ajoutez `NEXT_PUBLIC_SITE_URL` avec votre domaine final.
4. Deployez.

## Parcours utilisateur

1. L'utilisateur ouvre une collection depuis le menu.
2. Il consulte un produit.
3. Il choisit une taille.
4. Il clique sur `Commander sur WhatsApp`.
5. Le message WhatsApp est pre-rempli avec le produit, le prix et la taille.
