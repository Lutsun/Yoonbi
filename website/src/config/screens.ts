import chooseDark from '../assets/screenshots/choose-dark.webp'
import choose from '../assets/screenshots/choose.webp'
import detailDark from '../assets/screenshots/detail-dark.webp'
import detail from '../assets/screenshots/detail.webp'
import homeDark from '../assets/screenshots/home-dark.webp'
import home from '../assets/screenshots/home.webp'
import lineDark from '../assets/screenshots/line-dark.webp'
import line from '../assets/screenshots/line.webp'
import linesDark from '../assets/screenshots/lines-dark.webp'
import lines from '../assets/screenshots/lines.webp'
import navDark from '../assets/screenshots/nav-dark.webp'
import nav from '../assets/screenshots/nav.webp'
import searchDark from '../assets/screenshots/search-dark.webp'
import search from '../assets/screenshots/search.webp'

// Les vraies captures de l'application (simulateur iPhone, novembre 2026),
// en thème clair et sombre : le site montre celles du thème choisi.
export type Screen = { light: string; dark: string; alt: string }

export const SCREENS = {
  home: {
    light: home,
    dark: homeDark,
    alt: "Écran d'accueil de Yoonbi : la carte autour de Liberté 6 avec les arrêts de bus et du BRT, et le champ « Où allez-vous ? »",
  },
  search: {
    light: search,
    dark: searchDark,
    alt: 'Recherche de destination dans Yoonbi : le départ est votre position, avec les arrêts proches suggérés et leur distance à pied',
  },
  choose: {
    light: choose,
    dark: chooseDark,
    alt: 'Choix du trajet dans Yoonbi : 25 min, 400 FCFA, recommandé, 3 min à pied, le B1, puis 6 min à pied, sans correspondance',
  },
  detail: {
    light: detail,
    dark: detailDark,
    alt: 'Itinéraire Yoonbi vers la Place de la Nation : 25 min, 400 FCFA, 9 min à pied, avec le B1 direction Petersen',
  },
  nav: {
    light: nav,
    dark: navDark,
    alt: 'Guidage Yoonbi dans le B1 : « Descendez à Place de la Nation, encore 4 arrêts, prochain : Liberté 1 »',
  },
  lines: {
    light: lines,
    dark: linesDark,
    alt: 'Liste des lignes dans Yoonbi : 32 lignes, filtrables par réseau, avec leur tarif',
  },
  line: {
    light: line,
    dark: lineDark,
    alt: 'Fiche de la ligne B1 dans Yoonbi : 24 arrêts, tous les jours de 6h à 21h, un bus toutes les 6 minutes en semaine',
  },
} satisfies Record<string, Screen>
