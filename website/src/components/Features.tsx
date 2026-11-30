import { motion, useScroll, useSpring } from 'framer-motion'
import { BusFront, MapPinned, Navigation, Route } from 'lucide-react'
import { useRef } from 'react'
import type { LucideIcon } from 'lucide-react'

type Feature = { icon: LucideIcon; title: string; text: string; detail: string }

// Les quatre fonctions suivent l'ordre d'un trajet : on trouve l'arrêt, on
// choisit l'itinéraire, on se laisse guider, on s'informe sur la ligne. D'où
// leur présentation en stations le long d'une ligne.
const FEATURES: Feature[] = [
  {
    icon: MapPinned,
    title: 'Arrêts à proximité',
    text: "Repérez sur la carte les arrêts autour de vous et les lignes qui s'y arrêtent, pour savoir d'où partir.",
    detail: 'Distance à pied jusqu’à chaque arrêt',
  },
  {
    icon: Route,
    title: 'Itinéraires intelligents',
    text: 'Indiquez votre destination : YOONBI compare les trajets possibles, avec ou sans correspondance, et recommande le plus adapté.',
    detail: 'Durée et prix connus avant de partir',
  },
  {
    icon: Navigation,
    title: 'Navigation simplifiée',
    text: "Suivez votre trajet étape par étape : où marcher, quelle ligne prendre, combien d'arrêts avant de descendre.",
    detail: 'Nouvel itinéraire si vous changez de route',
  },
  {
    icon: BusFront,
    title: 'Informations transport',
    text: 'Consultez chaque ligne, ses arrêts, ses horaires et ses tarifs, et signalez un problème rencontré sur le réseau.',
    detail: 'BRT, Dakar Dem Dikk, Tata AFTU et TER',
  },
]

export default function Features() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <section id="fonctionnalites" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(2.4rem,6vw,4.25rem)] lg:col-span-7">Tout votre trajet, simplifié.</h2>
          <p className="lede max-w-[30rem] lg:col-span-5 lg:justify-self-end">
            Du premier pas jusqu'à l'arrêt où descendre, YOONBI vous accompagne à chaque étape du trajet.
          </p>
        </div>

        <ol ref={ref} className="relative mt-16 grid gap-12 sm:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* La ligne : grise, puis verte à mesure que la page défile. */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[1.625rem] w-[3px] rounded-full bg-line lg:top-[1.5625rem] lg:right-[12%] lg:bottom-auto lg:left-[1.625rem] lg:h-[3px] lg:w-auto" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute top-2 bottom-2 left-[1.625rem] w-[3px] origin-top rounded-full bg-brand lg:hidden"
          />
          <motion.span
            aria-hidden
            style={{ scaleX: progress }}
            className="absolute top-[1.5625rem] right-[12%] left-[1.625rem] hidden h-[3px] origin-left rounded-full bg-brand lg:block"
          />

          {FEATURES.map(({ icon: Icon, title, text, detail }) => (
            <li key={title} className="group relative pl-20 lg:pl-0">
              <span className="absolute top-0 left-0 grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full border-[3px] border-fg bg-surface text-fg transition-colors duration-300 group-hover:border-ink group-hover:bg-brand group-hover:text-ink lg:relative">
                <Icon size={22} strokeWidth={2.2} aria-hidden />
              </span>
              <h3 className="text-[1.375rem] font-extrabold tracking-[-0.025em] lg:mt-8">{title}</h3>
              <p className="mt-3 max-w-[22rem] leading-relaxed text-ink-soft">{text}</p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-wash px-3 py-1.5 text-[0.8125rem] font-bold text-brand-deep">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand" />
                {detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
