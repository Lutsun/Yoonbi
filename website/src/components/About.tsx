import CountUp from './CountUp'
import Reveal from './Reveal'
import Words from './Words'

// Chiffres réels de chaque réseau dans Yoonbi, relevés dans la base le
// 30 novembre 2026 (un arrêt partagé compte pour chaque réseau qui le dessert).
// Tarifs tels que l'app les calcule (services/fares.ts).
type Network = {
  name: string
  about: string
  lines: number
  stops: number
  stopLabel: string
  fare: string
  bar: string
}

const NETWORKS: Network[] = [
  {
    name: 'Sunu BRT',
    about: 'Le bus rapide, de Guédiawaye à Petersen.',
    lines: 2,
    stops: 24,
    stopLabel: 'stations',
    fare: '400 – 500 F',
    bar: 'bg-brt',
  },
  {
    name: 'Dakar Dem Dikk',
    about: 'Le réseau de bus de la capitale.',
    lines: 13,
    stops: 71,
    stopLabel: 'arrêts',
    fare: '≈ 150 – 250 F',
    bar: 'bg-ddd',
  },
  {
    name: 'Tata AFTU',
    about: 'Les minibus Tata, dans toute l’agglomération.',
    lines: 16,
    stops: 26,
    stopLabel: 'arrêts',
    fare: '≈ 150 – 300 F',
    bar: 'bg-aftu',
  },
  {
    name: 'TER',
    about: 'Le train express, de Dakar à l’aéroport AIBD.',
    lines: 1,
    stops: 14,
    stopLabel: 'gares',
    fare: '500 F par zone',
    bar: 'bg-ter',
  },
]

export default function About() {
  return (
    <section id="a-propos" className="bg-fg/[0.025]">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Words
            parts={[{ text: 'Les transports de Dakar,' }, { text: 'réunis.', className: 'text-green' }]}
            className="text-[clamp(2.6rem,6vw,5rem)] leading-[1] font-semibold tracking-[-0.05em] lg:col-span-7"
          />
          <Reveal className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-fg/60">
              Quatre réseaux, une seule application. Yoonbi connaît leurs lignes, leurs arrêts et leurs tarifs, et les
              combine quand c’est plus rapide.
            </p>
          </Reveal>
        </div>

        {/* Un réseau par rangée, comme un tableau de départs : son trait de
            couleur se trace à l'apparition. */}
        <div className="mt-16 border-t border-fg/15">
          <div className="hidden grid-cols-12 gap-6 py-4 text-sm text-fg/45 md:grid">
            <span className="col-span-5">Réseau</span>
            <span className="col-span-2 text-right">Lignes</span>
            <span className="col-span-2 text-right">Arrêts</span>
            <span className="col-span-3 text-right">Ticket</span>
          </div>
          {NETWORKS.map((n, i) => (
            <Reveal
              key={n.name}
              delay={i * 90}
              className="group grid grid-cols-2 gap-x-6 gap-y-5 border-t border-fg/10 py-8 md:grid-cols-12 md:items-center"
            >
              <div className="col-span-2 md:col-span-5">
                <span aria-hidden className={`line-draw block h-1.5 w-24 rounded-full ${n.bar}`} />
                <h3 className="mt-5 text-[clamp(1.8rem,3vw,2.6rem)] leading-none font-semibold tracking-[-0.045em] transition-transform duration-500 group-hover:translate-x-2">
                  {n.name}
                </h3>
                <p className="mt-3 text-fg/55">{n.about}</p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <p className="font-display text-5xl font-semibold tracking-[-0.05em]">
                  <CountUp to={n.lines} />
                </p>
                <p className="mt-1 text-sm text-fg/50 md:hidden">{n.lines > 1 ? 'lignes' : 'ligne'}</p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <p className="font-display text-5xl font-semibold tracking-[-0.05em]">
                  <CountUp to={n.stops} />
                </p>
                <p className="mt-1 text-sm text-fg/50">{n.stopLabel}</p>
              </div>
              <p className="col-span-2 font-display text-2xl font-semibold tracking-[-0.03em] md:col-span-3 md:text-right">
                {n.fare}
              </p>
            </Reveal>
          ))}
          <div className="flex flex-col gap-2 border-t border-fg/15 pt-6 text-fg/55 sm:flex-row sm:justify-between">
            <p>Au total : 32 lignes et 122 arrêts et gares, sur une seule carte.</p>
            <p>≈ : estimation selon la distance, sans grille officielle publiée.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
