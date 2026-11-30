import { BusFront, TrainFront } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import CountUp from './CountUp'
import Reveal from './Reveal'

// Chiffres réels de chaque réseau dans Yoonbi, relevés dans la base le
// 30 novembre 2026 (un arrêt partagé compte pour chaque réseau qui le dessert).
// Tarifs tels que l'app les calcule (services/fares.ts).
type Network = {
  short: string
  name: string
  icon: LucideIcon
  lines: number
  stops: number
  stopLabel: string
  fare: string
  card: string
  badge: string
}

const NETWORKS: Network[] = [
  {
    short: 'BRT',
    name: 'Sunu BRT',
    icon: BusFront,
    lines: 2,
    stops: 24,
    stopLabel: 'stations',
    fare: '400 F dans une zone, 500 F au-delà',
    card: 'bg-[#e3f6f4] dark:bg-[#0c2422]',
    badge: 'bg-brt text-white',
  },
  {
    short: 'DDD',
    name: 'Dakar Dem Dikk',
    icon: BusFront,
    lines: 13,
    stops: 71,
    stopLabel: 'arrêts',
    fare: 'Environ 150 à 250 F selon la distance',
    card: 'bg-[#e9effd] dark:bg-[#121a33]',
    badge: 'bg-ddd text-white',
  },
  {
    short: 'AFTU',
    name: 'Tata AFTU',
    icon: BusFront,
    lines: 16,
    stops: 26,
    stopLabel: 'arrêts',
    fare: 'Environ 150 à 300 F selon la distance',
    card: 'bg-[#fef4e2] dark:bg-[#2a1f0c]',
    badge: 'bg-aftu text-black',
  },
  {
    short: 'TER',
    name: 'Train Express Régional',
    icon: TrainFront,
    lines: 1,
    stops: 14,
    stopLabel: 'gares',
    fare: '500 F par zone, AIBD de 3 000 à 4 000 F',
    card: 'bg-[#f1ebfe] dark:bg-[#1c1433]',
    badge: 'bg-ter text-white',
  },
]

export default function About() {
  return (
    <section id="a-propos">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <h2 className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.04em]">
              Les transports de Dakar, <span className="text-green">réunis.</span>
            </h2>
          </Reveal>
          <Reveal className="space-y-5 text-lg leading-relaxed text-fg/65 lg:col-span-6 lg:pt-2" delay={120}>
            <p>
              À Dakar, les transports en commun desservent toute la ville. Mais savoir quel arrêt rejoindre, quelle
              ligne prendre et où descendre n'est pas toujours simple, surtout quand on ne connaît pas le trajet.
            </p>
            <p>
              Yoonbi rassemble les quatre réseaux dans une seule application, et vous donne ces informations au moment
              où vous en avez besoin : avant de partir, puis tout au long du trajet.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {NETWORKS.map((n, i) => {
            const Icon = n.icon
            return (
              <Reveal
                key={n.short}
                delay={i * 110}
                className={`flex flex-col rounded-[2rem] p-7 transition-transform duration-300 hover:-translate-y-1 ${n.card}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${n.badge}`}>
                    <Icon size={22} strokeWidth={2} aria-hidden />
                  </span>
                  <span className="font-display text-sm font-semibold text-fg/50">{n.short}</span>
                </div>
                <h3 className="mt-8 text-[1.45rem] leading-tight font-semibold tracking-[-0.03em]">{n.name}</h3>
                <dl className="mt-6 grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm text-fg/55">{n.lines > 1 ? 'lignes' : 'ligne'}</dt>
                    <dd className="font-display text-4xl font-semibold tracking-[-0.04em]">
                      <CountUp to={n.lines} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-fg/55">{n.stopLabel}</dt>
                    <dd className="font-display text-4xl font-semibold tracking-[-0.04em]">
                      <CountUp to={n.stops} />
                    </dd>
                  </div>
                </dl>
                <p className="mt-auto border-t border-fg/10 pt-5 text-[0.9375rem] leading-snug text-fg/70">{n.fare}</p>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-fg/10 px-7 py-6">
          <p className="text-lg text-fg/65">
            Au total dans Yoonbi : <strong className="font-semibold text-fg">32 lignes</strong> et{' '}
            <strong className="font-semibold text-fg">122 arrêts et gares</strong>, sur une seule carte.
          </p>
          <a href="#fonctionnalites" className="font-semibold text-green-deep transition-colors hover:text-green">
            Voir la carte du réseau
          </a>
        </Reveal>
      </div>
    </section>
  )
}
