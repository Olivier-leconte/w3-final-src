import musique from "./assets/audio/ambiance_horreur.mp3"

const bouton = document.querySelector("#btn-son")

if (bouton) {
  const audio = new Audio(musique)
  audio.loop = true
  audio.volume = 0.4

  bouton.addEventListener("click", () => {
    if (audio.paused) {
      audio.play()
      bouton.textContent = "🔊"
      bouton.setAttribute("aria-pressed", "true")
    } else {
      audio.pause()
      bouton.textContent = "🔇"
      bouton.setAttribute("aria-pressed", "false")
    }
  })
}