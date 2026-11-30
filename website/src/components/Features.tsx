import { Check } from 'lucide-react'
import { SCREENS, type Screen } from '../config/screens'
import Phone from './Phone'

type Feature = { title: string; text: string; points: string[]; screen: Screen }

const FEATURES: Feature[] = [
  {
    title: 'Les arrêts autour de vous.',
    text: "Ouvrez Yoonbi : la carte montre les arrêts de bus, les stations du BRT et les gares du TER autour de votre position, avec les lignes qui s'y arrêtent.",
    points: [
      'La distance à pied jusqu’à chaque arrêt',
      'Les lieux utiles de la ville : hôpitaux, mairies, monuments',
      'Une recherche par arrêt, par quartier ou par lieu',
    ],
    screen: SCREENS.home,
  },
  {
    title: 'Le meilleur trajet, avec son prix.',
    text: 'Indiquez où vous allez. Yoonbi compare les trajets possibles, avec ou sans correspondance, et vous recommande le plus adapté.',
    points: [
      'La durée totale et les minutes de marche',
      'Le prix de chaque ticket, en FCFA',
      'Bus, BRT et TER combinés quand c’est plus rapide',
    ],
    screen: SCREENS.detail,
  },
  {
    title: 'Guidé jusqu’à votre arrêt.',
    text: "Pendant le trajet, Yoonbi vous indique quoi faire : où marcher, quelle ligne prendre et combien d'arrêts il reste avant de descendre.",
    points: [
      'Les arrêts restants, mis à jour en direct',
      'Un nouvel itinéraire si vous changez de route',
      'L’arrêt où descendre annoncé à l’avance',
    ],
    screen: SCREENS.nav,
  },
  {
    title: 'Toutes les lignes, au même endroit.',
    text: 'Consultez chaque ligne avec ses arrêts, ses horaires et ses tarifs. Un arrêt déplacé ou une ligne modifiée ? Signalez-le depuis l’application.',
    points: [
      'Les 32 lignes du BRT, de Dakar Dem Dikk, de Tata AFTU et du TER',
      'Les horaires et la fréquence de passage',
      'Les tarifs officiels du BRT et du TER',
    ],
    screen: SCREENS.line,
  },
]

export default function Features() {
  return (
    <section id="fonctionnalites" className="border-b border-fg/10">
      <div className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 sm:pt-32">
        <h2 className="max-w-2xl text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.04em]">
          Tout votre trajet, simplifié.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg/60">
          Du premier pas jusqu'à l'arrêt où descendre, Yoonbi vous accompagne à chaque étape.
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
        {FEATURES.map((f, i) => (
          <article
            key={f.title}
            className="grid items-center gap-10 border-t border-fg/10 py-16 first:mt-16 sm:py-20 lg:grid-cols-2 lg:gap-20"
          >
            <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
              <h3 className="text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.12] font-semibold tracking-[-0.035em]">
                {f.title}
              </h3>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-fg/60">{f.text}</p>
              <ul className="mt-8 space-y-3.5">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-3 text-fg/80">
                    <Check size={20} strokeWidth={2} className="mt-0.5 shrink-0 text-green" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            {/* L'écran, posé sur un fond à peine teinté et coupé par le bas. */}
            <div className="relative h-[30rem] overflow-hidden rounded-[2rem] bg-fg/[0.035] sm:h-[34rem]">
              <Phone screen={f.screen} className="absolute top-12 left-1/2 w-[16.5rem] -translate-x-1/2 sm:top-14 sm:w-[18rem]" />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
