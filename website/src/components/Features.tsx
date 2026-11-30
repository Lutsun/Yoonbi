import { motion } from 'framer-motion'
import { BusFront, MapPinned, Navigation, Route } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import detailShotDark from '../assets/screenshots/detail-dark.webp'
import detailShot from '../assets/screenshots/detail.webp'
import homeShotDark from '../assets/screenshots/home-dark.webp'
import homeShot from '../assets/screenshots/home.webp'
import navShotDark from '../assets/screenshots/nav-dark.webp'
import navShot from '../assets/screenshots/nav.webp'

// Un extrait d'une vraie capture de l'app, cadré sur la partie utile
// (la carte, les étapes, le bandeau de guidage), dans le thème du site.
function ScreenCrop({
  light,
  dark,
  position,
  alt,
  className = '',
}: {
  light: string
  dark: string
  position: string
  alt: string
  className?: string
}) {
  const img = 'absolute inset-0 h-full w-full object-cover'
  return (
    <div className={`relative overflow-hidden rounded-[1.5rem] ring-1 ring-fg/10 ${className}`}>
      <img src={light} alt={alt} loading="lazy" decoding="async" className={`${img} dark:hidden`} style={{ objectPosition: position }} />
      <img src={dark} alt={alt} loading="lazy" decoding="async" className={`${img} hidden dark:block`} style={{ objectPosition: position }} />
    </div>
  )
}

function Cell({
  icon: Icon,
  title,
  text,
  children,
  className = '',
  delay = 0,
}: {
  icon: LucideIcon
  title: string
  text: string
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col overflow-hidden rounded-[2rem] bg-mist p-6 ring-1 ring-fg/[0.06] sm:p-8 ${className}`}
    >
      <div className="flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand text-ink transition-transform duration-300 group-hover:-rotate-6">
          <Icon size={22} strokeWidth={2.3} aria-hidden />
        </span>
        <div>
          <h3 className="text-[1.375rem] leading-tight font-extrabold tracking-[-0.025em] sm:text-[1.5rem]">{title}</h3>
          <p className="mt-2 max-w-[30rem] leading-relaxed text-ink-soft">{text}</p>
        </div>
      </div>
      <div className="mt-7 flex-1">{children}</div>
    </motion.article>
  )
}

// Tarifs tels que l'app les calcule (services/fares.ts) : officiels pour le
// BRT et le TER, estimations publiées pour Dakar Dem Dikk et Tata AFTU.
const FARES = [
  { network: 'BRT', color: '#00A99D', fare: '400 F dans une zone, 500 F au-delà' },
  { network: 'TER', color: '#7C3AED', fare: '500 F par zone, AIBD de 3 000 à 4 000 F' },
  { network: 'Dakar Dem Dikk', color: '#1D4ED8', fare: 'environ 150 à 250 F' },
  { network: 'Tata AFTU', color: '#F59E0B', fare: 'environ 150 à 300 F' },
]

export default function Features() {
  return (
    <section id="fonctionnalites" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(2.4rem,6vw,4.25rem)] lg:col-span-7">Tout votre trajet, simplifié.</h2>
          <p className="lede max-w-[30rem] lg:col-span-5 lg:justify-self-end">
            Du premier pas jusqu'à l'arrêt où descendre, YOONBI vous accompagne à chaque étape du trajet.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:mt-16 lg:grid-cols-12">
          <Cell
            icon={MapPinned}
            title="Arrêts à proximité"
            text="Repérez sur la carte les arrêts autour de vous et les lignes qui s'y arrêtent, avec la distance à pied jusqu'à chacun."
            className="lg:col-span-7"
          >
            <ScreenCrop
              light={homeShot}
              dark={homeShotDark}
              position="50% 38%"
              alt="Carte YOONBI autour de Liberté 6, avec les arrêts de bus et du BRT"
              className="h-64 sm:h-80"
            />
          </Cell>

          <Cell
            icon={Route}
            title="Itinéraires intelligents"
            text="Indiquez votre destination : YOONBI compare les trajets possibles et vous donne la durée et le prix avant de partir."
            className="lg:col-span-5"
            delay={0.08}
          >
            <ScreenCrop
              light={detailShot}
              dark={detailShotDark}
              position="50% 72%"
              alt="Étapes d'un itinéraire YOONBI : marcher jusqu'à Liberté 6, prendre le B1, descendre à Place de la Nation"
              className="h-64 sm:h-80"
            />
          </Cell>

          <Cell
            icon={Navigation}
            title="Navigation simplifiée"
            text="Suivez le trajet étape par étape : la ligne à prendre, les arrêts restants, et un nouvel itinéraire si vous changez de route."
            className="lg:col-span-5"
          >
            <ScreenCrop
              light={navShot}
              dark={navShotDark}
              position="50% 6%"
              alt="Bandeau de guidage YOONBI : « Descendez à Place de la Nation, encore 4 arrêts »"
              className="h-56 sm:h-64"
            />
          </Cell>

          <Cell
            icon={BusFront}
            title="Informations transport"
            text="Chaque ligne avec ses arrêts, ses horaires et ses tarifs. Et si quelque chose a changé sur le réseau, vous pouvez le signaler."
            className="lg:col-span-7"
            delay={0.08}
          >
            <ul className="divide-y divide-fg/10 rounded-[1.5rem] bg-card px-5 ring-1 ring-fg/10">
              {FARES.map((f) => (
                <li key={f.network} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <span className="flex items-center gap-2.5 font-extrabold">
                    <span aria-hidden className="h-3 w-3 rounded-[4px]" style={{ background: f.color }} />
                    {f.network}
                  </span>
                  <span className="text-[0.9375rem] font-semibold text-ink-soft sm:text-right">{f.fare}</span>
                </li>
              ))}
            </ul>
          </Cell>
        </div>
      </div>
    </section>
  )
}
