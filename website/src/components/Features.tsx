import { Check, MapPinned, Navigation, Route, TramFront } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SCREENS, type Screen } from '../config/screens'
import Phone from './Phone'
import Reveal from './Reveal'

type Feature = {
  icon: LucideIcon
  title: string
  text: string
  points: string[]
  screen: Screen
  /** Couleur d'accent et fond du panneau, reprises des réseaux de l'app. */
  accent: string
  panel: string
}

const FEATURES: Feature[] = [
  {
    icon: MapPinned,
    title: 'Les arrêts autour de vous.',
    text: "Ouvrez Yoonbi : la carte montre les arrêts de bus, les stations du BRT et les gares du TER autour de votre position, avec les lignes qui s'y arrêtent.",
    points: [
      'La distance à pied jusqu’à chaque arrêt',
      'Les lieux utiles de la ville : hôpitaux, mairies, monuments',
      'Une recherche par arrêt, par quartier ou par lieu',
    ],
    screen: SCREENS.home,
    accent: 'text-green bg-green/15',
    panel: 'bg-[#e8f8ee] dark:bg-[#11261a]',
  },
  {
    icon: Route,
    title: 'Le meilleur trajet, avec son prix.',
    text: 'Indiquez où vous allez. Yoonbi compare les trajets possibles, avec ou sans correspondance, et vous recommande le plus adapté.',
    points: [
      'La durée totale et les minutes de marche',
      'Le prix de chaque ticket, en FCFA',
      'Bus, BRT et TER combinés quand c’est plus rapide',
    ],
    screen: SCREENS.detail,
    accent: 'text-brt bg-brt/15',
    panel: 'bg-[#e3f6f4] dark:bg-[#0d2624]',
  },
  {
    icon: Navigation,
    title: 'Guidé jusqu’à votre arrêt.',
    text: "Pendant le trajet, Yoonbi vous indique quoi faire : où marcher, quelle ligne prendre et combien d'arrêts il reste avant de descendre.",
    points: [
      'Les arrêts restants, mis à jour en direct',
      'Un nouvel itinéraire si vous changez de route',
      'L’arrêt où descendre annoncé à l’avance',
    ],
    screen: SCREENS.nav,
    accent: 'text-ddd bg-ddd/12 dark:text-[#7c9cf5]',
    panel: 'bg-[#e9effd] dark:bg-[#131c35]',
  },
  {
    icon: TramFront,
    title: 'Toutes les lignes, au même endroit.',
    text: 'Consultez chaque ligne avec ses arrêts, ses horaires et ses tarifs. Un arrêt déplacé ou une ligne modifiée ? Signalez-le depuis l’application.',
    points: [
      'Les 32 lignes du BRT, de Dakar Dem Dikk, de Tata AFTU et du TER',
      'Les horaires et la fréquence de passage',
      'Les tarifs officiels du BRT et du TER',
    ],
    screen: SCREENS.line,
    accent: 'text-ter bg-ter/12 dark:text-[#a78bfa]',
    panel: 'bg-[#f1ebfe] dark:bg-[#1d1534]',
  },
]

export default function Features() {
  return (
    <section id="fonctionnalites" className="bg-fg/[0.025]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.04em]">
            Tout votre trajet, simplifié.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-fg/65">
            Du premier pas jusqu'à l'arrêt où descendre, Yoonbi vous accompagne à chaque étape.
          </p>
        </Reveal>

        <div className="mt-16 space-y-6 sm:mt-20">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <article
                key={f.title}
                className="grid items-center gap-10 rounded-[2.5rem] border border-fg/10 bg-bg p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14"
              >
                <Reveal className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${f.accent}`}>
                    <Icon size={22} strokeWidth={2} aria-hidden />
                  </span>
                  <h3 className="mt-6 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.1] font-semibold tracking-[-0.035em]">
                    {f.title}
                  </h3>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-fg/65">{f.text}</p>
                  <ul className="mt-8 space-y-3.5">
                    {f.points.map((p) => (
                      <li key={p} className="flex gap-3 text-fg/80">
                        <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${f.accent}`}>
                          <Check size={13} strokeWidth={3} aria-hidden />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={150} className={`relative h-[28rem] overflow-hidden rounded-[2rem] sm:h-[34rem] ${f.panel}`}>
                  {/* Centrage et flottement sur deux éléments : l'animation agit sur
                      « translate » et écraserait le centrage. */}
                  <div className="absolute top-12 left-1/2 w-[16rem] -translate-x-1/2 sm:top-14 sm:w-[18rem]">
                    <div className="animate-float" style={{ animationDelay: `${i * 0.8}s` }}>
                      <Phone screen={f.screen} />
                    </div>
                  </div>
                </Reveal>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
