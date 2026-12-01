import Reveal from './Reveal'
import Words from './Words'

// Chiffres réels de chaque réseau dans Yoonbi, relevés dans la base le
// 30 novembre 2026 (un arrêt partagé compte pour chaque réseau qui le dessert).
// Tarifs tels que l'app les calcule (services/fares.ts).
type Network = {
  name: string
  about: string
  lines: string
  stops: string
  fare: string
  /** Couleur du réseau dans l'app (trait et arrêts du schéma). */
  color: string
  tint: string
}

const NETWORKS: Network[] = [
  {
    name: 'Sunu BRT',
    about: 'Le bus rapide en site propre, de Guédiawaye à Petersen.',
    lines: '2 lignes',
    stops: '24 stations',
    fare: '400 à 500 F',
    color: 'var(--color-brt)',
    tint: 'bg-[#e3f6f4] dark:bg-[#0c2422]',
  },
  {
    name: 'Dakar Dem Dikk',
    about: 'Le réseau de bus urbains et de banlieue de la capitale.',
    lines: '13 lignes',
    stops: '71 arrêts',
    fare: '≈ 150 à 250 F',
    color: 'var(--color-ddd)',
    tint: 'bg-[#e9effd] dark:bg-[#121a33]',
  },
  {
    name: 'Tata AFTU',
    about: 'Les minibus Tata, dans toute l’agglomération.',
    lines: '16 lignes',
    stops: '26 arrêts',
    fare: '≈ 150 à 300 F',
    color: 'var(--color-aftu)',
    tint: 'bg-[#fef4e2] dark:bg-[#2a1f0c]',
  },
  {
    name: 'TER',
    about: 'Le train express, de la gare de Dakar à l’aéroport AIBD.',
    lines: '1 ligne',
    stops: '14 gares',
    fare: '500 F par zone',
    color: 'var(--color-ter)',
    tint: 'bg-[#f1ebfe] dark:bg-[#1c1433]',
  },
]

// Un schéma de ligne, comme sur un plan de transport : le trait se trace et
// les arrêts apparaissent l'un après l'autre quand la carte arrive à l'écran.
function LineStrip({ color }: { color: string }) {
  const stops = [8, 30, 52, 74, 96, 118, 140, 162, 184]
  return (
    <svg viewBox="0 0 192 24" aria-hidden className="h-6 w-full overflow-visible">
      <line x1={8} y1={12} x2={184} y2={12} stroke={color} strokeWidth={4} strokeLinecap="round" className="line-draw" />
      {stops.map((x, i) => {
        const end = i === 0 || i === stops.length - 1
        return (
          <circle
            key={x}
            cx={x}
            cy={12}
            r={end ? 6.5 : 4.5}
            fill={end ? color : 'var(--color-bg)'}
            stroke={color}
            strokeWidth={3}
            className="stop-pop"
            style={{ ['--i' as string]: i }}
          />
        )
      })}
    </svg>
  )
}

export default function About() {
  return (
    <section id="a-propos">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <Words
            parts={[{ text: 'Les transports de Dakar,' }, { text: 'réunis.', className: 'text-green' }]}
            className="text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.045em] lg:col-span-7"
          />
          <Reveal className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-fg/60">
              Quatre réseaux, une seule application. Yoonbi connaît leurs lignes, leurs arrêts et leurs tarifs, et les
              combine quand c’est plus rapide.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NETWORKS.map((n, i) => (
            <Reveal
              key={n.name}
              delay={i * 100}
              className={`group flex flex-col rounded-[1.75rem] p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${n.tint}`}
            >
              <LineStrip color={n.color} />
              <h3 className="mt-7 text-xl font-semibold tracking-[-0.03em]">{n.name}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg/60">{n.about}</p>
              <dl className="mt-auto pt-7 text-[0.9375rem]">
                <div className="flex justify-between border-t border-fg/10 py-2.5">
                  <dt className="text-fg/55">Réseau</dt>
                  <dd className="font-medium">
                    {n.lines}, {n.stops}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-fg/10 pt-2.5">
                  <dt className="text-fg/55">Ticket</dt>
                  <dd className="font-medium">{n.fare}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-6 text-sm text-fg/50">
            ≈ : prix estimé selon la distance, ces réseaux ne publiant pas de grille par arrêt. Au total, 32 lignes et
            122 arrêts et gares sur une seule carte.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
