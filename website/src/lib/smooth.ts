import Lenis from 'lenis'

// Défilement amorti sur tout le site (Lenis), désactivé si le visiteur a
// demandé moins d'animations. Les liens d'ancre (#section) en profitent aussi,
// en tenant compte de la hauteur de la barre de navigation.
let lenis: Lenis | null = null

export function startSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  lenis = new Lenis({ autoRaf: true, anchors: { offset: -64 }, lerp: 0.1 })
}

export function stopSmoothScroll() {
  lenis?.destroy()
  lenis = null
}

/** Fait défiler jusqu'à une position, en douceur si possible. */
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y)
  else window.scrollTo({ top: y, behavior: 'smooth' })
}
