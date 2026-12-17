// EXPLICATION
// main.js est chargé sur les 3 pages. Il importe tous les autres fichiers.
// - style.css : les styles (Tailwind et daisyUI)
// - @fontsource/cinzel : la police des titres (installée avec npm)
// - gsapAnimations : la fonction qui contient toutes les animations (on l'appelle plus bas)
// - model-viewer : le modèle 3D du miroir dans le header
// - contact.js, galerie.js, son.js : un fichier par fonctionnalité

import "./style.css"
import "@fontsource/cinzel/400.css"
import "@fontsource/cinzel/700.css"
import { gsapAnimations } from "./gsap.js"
import "@google/model-viewer"
import "./contact.js"
import "./galerie.js"
import "./son.js"

gsapAnimations()

// SAUVEGARDE DU THÈME (localStorage)
// - interrupteur : le bouton de thème dans le header
// - Au chargement, si "theme" vaut "rouge" dans le localStorage, on coche le bouton
// - Quand on clique, on sauvegarde "rouge" (coché) ou "light" (pas coché)
const interrupteur = document.querySelector(".theme-controller")

if (localStorage.getItem("theme") === "rouge") {
  interrupteur.checked = true
}

interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem("theme", "rouge")
  } else {
    localStorage.setItem("theme", "light")
  }
})