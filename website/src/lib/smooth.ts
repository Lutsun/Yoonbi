// Défilement vers une position, en douceur (sauf si le visiteur a demandé
// moins d'animations : le navigateur saute alors directement).
export function scrollToY(y: number) {
  window.scrollTo({ top: y, behavior: 'smooth' })
}
