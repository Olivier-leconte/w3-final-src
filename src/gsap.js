// EXPLICATION,
// - Chaque "if (document.querySelector(...))" vérifie que l'élément existe sur la page.
//   gsap.js est chargé sur les 3 pages, alors ça évite les erreurs dans la console.
// - gsap.from("#x", {...}) : l'élément part de ces valeurs et revient à son état normal.
// - start: "top 80%" : l'animation démarre quand le haut de l'élément atteint 80 % de l'écran.

import gsap from "gsap"
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger, DrawSVGPlugin)

export function gsapAnimations() {

  // PAGE ACCUEIL
  if (document.querySelector("#titre-hero")) {

    // Le titre se brouille pendant 2 secondes, puis "Silent Hill 2" apparaît
    gsap.to("#titre-hero", {
      duration: 2,
      scrambleText: { text: "Silent Hill 2", chars: "upperCase" }
    })

    // Timeline : le titre, puis le texte, puis le bouton (chacun attend le précédent)
    gsap.timeline()
      .from("#titre-hero", { opacity: 0, y: 40, duration: 1 })
      .from("#texte-hero", { opacity: 0, y: 20, duration: 0.8 })
      .from("#bouton-hero", { opacity: 0, scale: 0.8, duration: 0.6 })
  }

  // PAGE ACCUEIL : la section Lancement monte en apparaissant quand on arrive dessus
  if (document.querySelector("#lancement")) {
    gsap.from("#lancement", {
      opacity: 0,
      y: 60,
      duration: 1,
      scrollTrigger: { trigger: "#lancement", start: "top 80%" }
    })
  }

  // PAGE LE JEU
  if (document.querySelector("#zone-1")) {

    // La ligne rouge sous le titre se dessine
    gsap.from("#ligne-titre", {
      drawSVG: "0%",
      duration: 1.5,
      scrollTrigger: { trigger: "#ligne-titre", start: "top 85%" }
    })

    // Les 3 zones, puis la galerie, apparaissent une après l'autre au défilement
    gsap.from("#zone-1", {
      opacity: 0,
      y: 60,
      duration: 1,
      scrollTrigger: { trigger: "#zone-1", start: "top 80%" }
    })

    gsap.from("#zone-2", {
      opacity: 0,
      y: 60,
      duration: 1,
      scrollTrigger: { trigger: "#zone-2", start: "top 80%" }
    })

    gsap.from("#zone-3", {
      opacity: 0,
      y: 60,
      duration: 1,
      scrollTrigger: { trigger: "#zone-3", start: "top 80%" }
    })

    gsap.from("#galerie", {
      opacity: 0,
      y: 60,
      duration: 1,
      scrollTrigger: { trigger: "#galerie", start: "top 80%" }
    })
  }
}