# Égalité Pour Tous — Site vitrine

Site vitrine statique (HTML/CSS/JS) organisé par sections et rendu dynamique à partir d’un fichier de contenu.

## Structure

- `index.html`: point d’entrée et sections vides
- `css/styles.css`: styles globaux et composants
- `data/content.js`: contenu du site (texte, stats, partenaires, etc.)
- `js/render.js`: fonctions de rendu des sections
- `js/main.js`: initialisation et interactions (menu, scroll, compteurs, FAQ)
- `assets/`: images et logo

## Lancer en local

Ouvrez `index.html` dans un navigateur. Pour éviter les soucis CORS liés aux modules ES, utilisez un petit serveur local:

- Python: `python3 -m http.server 5173`
- Node (serve): `npx serve -l 5173`

Ensuite visitez `http://localhost:5173/egalite-pour-tous/` si vous servez la racine du workspace, ou `http://localhost:5173/` si vous servez directement ce dossier.

## Personnalisation rapide

- Texte & données: modifiez `data/content.js`
- Couleurs & styles: modifiez `css/styles.css`
- Logos partenaires: ajoutez des fichiers dans `assets/` puis référez-les dans `data/content.js`

## Déploiement

- GitHub Pages, Netlify, Vercel (static) — déployez le dossier `egalite-pour-tous/` tel quel.