# Portfolio Sarah Masoch : mode d'emploi

## Ce qu'il y a dans ce dossier
- `index.html` : la page
- `assets/js/projets.js` : **tes projets, le seul fichier à modifier**
- `assets/projets/` : mets ici tes visuels, vidéos et PDF (un dossier par projet)
- `assets/couvertures/` : les couvertures des livres
- `assets/css/`, `assets/js/app.js` : le style et les animations, n'y touche pas
- `404.html`, `favicon.svg`, `og-image.jpg` : page d'erreur, icône d'onglet, aperçu quand on partage le lien

## Ajouter une création
1. Crée un dossier `assets/projets/mon-projet/` et mets-y tes fichiers (jpg, png, mp4, pdf).
2. Dans `assets/js/projets.js`, copie un bloc `{ ... }`, colle-le avant celui de « contact » et change les textes.
3. Dans `"media"`, ajoute une ligne par fichier : `["Légende", "assets/projets/mon-projet/visuel.jpg"]`.
   Un lien YouTube marche aussi.
4. Pas besoin de couverture : si tu enlèves la ligne `"art"`, elle est dessinée automatiquement.

Chaque projet a son propre lien, par exemple `https://sarahmasoch85-tech.github.io/#stockholm`.
