import gsap from "gsap"
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger, DrawSVGPlugin)

if (document.querySelector("#titre-hero")) {
  gsap.to("#titre-hero", { duration: 2, scrambleText: "Silent Hill 2" })

  const tl = gsap.timeline()
  tl.from("#titre-hero", { opacity: 0, y: 40, duration: 1 })
    .from("#texte-hero", { opacity: 0, y: 20, duration: 0.8 })
    .from("#bouton-hero", { opacity: 0, scale: 0.8, duration: 0.6 })
}

gsap.utils.toArray(".apparait").forEach((bloc) => {
  gsap.from(bloc, {
    opacity: 0,
    y: 60,
    duration: 1,
    scrollTrigger: { trigger: bloc, start: "top 80%" },
  })
})


if (document.querySelector("#ligne-titre")) {
  gsap.from("#ligne-titre", {
    drawSVG: 0,
    duration: 1.5,
    scrollTrigger: { trigger: "#ligne-titre", start: "top 85%" },
  })
}