// Configuration centrale du site. Tous les boutons « Essayer YOONBI » et le
// QR code lisent appUrl ici : changer VITE_APP_URL suffit à tout rediriger.
export const appConfig = {
  appUrl: import.meta.env.VITE_APP_URL || '#',
  // Coordonnées affichées dans le pied de page. Laissez vide tant qu'elles
  // ne sont pas définies : le site affiche alors « bientôt disponible ».
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || '',
}

export const hasAppUrl = appConfig.appUrl !== '#'
