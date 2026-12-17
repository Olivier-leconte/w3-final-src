# Silent Hill 2 – Site de lancement du remake

Projet final du cours 582-311-web3 (Collège Montmorency).
Microsite de 3 pages (Accueil, Le jeu, Contact) pour le lancement du remake de Silent Hill 2.

**Site publié (GitHub Pages) :** [COLLE ICI TON LIEN GITHUB PAGES]

## Technologies

Vite (Vanilla JS), Tailwind CSS v4, daisyUI v5, GSAP (timeline, ScrollTrigger, ScrambleText, DrawSVG), PhotoSwipe, model-viewer, EmailJS, Fontsource (Cinzel).

## Médias

- Vidéo du hero : extrait de la bande-annonce officielle du jeu
- Images du jeu : captures d'écran du jeu (Steam)
- Musique d'ambiance et effet sonore : [NOM DU SITE ET DE L'AUTEUR, ex. Pixabay]
- Modèle 3D du miroir : [NOM DE L'AUTEUR ET SOURCE, ex. Sketchfab]

Projet étudiant non affilié aux titulaires des droits.

## IA

**IA utilisée :** Claude (Anthropic), modèle Sonnet 5.5.

**Demandes faites à l'IA :**
1. Exemples de sites à utiliser comme inspiration pour le design.
2. Explication du contenu de `style.css` (`@import` charge Tailwind, `@plugin` charge daisyUI et déclare les thèmes).
3. Explication de classes Tailwind (`py`, `px`) et de `loading="lazy"`.
4. Idées de couleurs rouges en lien avec Silent Hill.
5. Aide pour la mise en page de la section Zones (image et texte, `hero-content`).
6. Explication de la structure d'une galerie PhotoSwipe et de la différence entre `href` et `src`.
8. Choix de la police Cinzel avec Fontsource.
9.  Aide pour code du bouton de thème avec localStorage, du bouton de son (`son.js`) et de la galerie (`galerie.js`).
10. Aide pour les animations GSAP (timeline, ScrollTrigger, ScrambleText, animation SVG).
11. Aide pour le débogage (formulaire de contact, chemins des fichiers, erreurs de console).

**Fichiers concernés :**
`src/style.css`, `src/main.js`, `src/gsap.js`, `src/son.js`, `src/galerie.js`, `src/contact.js`, `index.html`, `jeu.html`, `contact.html`.
