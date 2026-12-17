import './style.css'
import './gsap.js'
import "./contact.js"
import "@google/model-viewer"
import "./galerie.js"
import "./son.js"
import "@fontsource/cinzel/400.css"
import "@fontsource/cinzel/700.css"



const interrupteur = document.querySelector(".theme-controller")

if (interrupteur) { 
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
}


