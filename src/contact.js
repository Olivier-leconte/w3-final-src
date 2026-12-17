// EXPLICATION
// - emailjs.init : on donne notre clé publique
// - preventDefault : la page ne se recharge pas
// - .catch : si l'envoi échoue, message rouge
// - .finally : dans les deux cas, on réactive le bouton
// - Le if vérifie que le formulaire existe (il est seulement sur la page Contact)

import emailjs from "@emailjs/browser"
import effet from "./assets/audio/notification.mp3"

const formulaire = document.querySelector("#formulaire-contact")

if (formulaire) {
  emailjs.init({ publicKey: "Uh2t04lKD2RLZoP3O" })

  const SERVICE_ID = "service_opur37q"
  const TEMPLATE_ID = "template_jz79a05"

  const bouton = formulaire.querySelector("button[type='submit']")
  const retour = document.querySelector("#retour-envoi")

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault()
    bouton.disabled = true

    const templateParams = {
      mon_sujet: formulaire.sujet.value,
      mon_message: formulaire.message.value,
      email: formulaire.courriel.value,
    }

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        retour.className = "alert alert-success"
        retour.textContent = "Merci ! Votre message a bien été envoyé."
        formulaire.reset()
        new Audio(effet).play()
      })
      .catch(() => {
        retour.className = "alert alert-error"
        retour.textContent = "Oups ! L'envoi a échoué. Veuillez réessayer plus tard."
      })
      .finally(() => {
        bouton.disabled = false
      })
  })
}