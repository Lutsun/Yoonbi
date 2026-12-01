import { useEffect, useRef, useState } from 'react'
import { NETWORK_LABELS, NETWORK_LINES, NETWORK_STOPS, NETWORK_VIEWBOX, type NetworkOp } from '../data/network'
import Reveal from './Reveal'
import Words from './Words'

// Chiffres réels de chaque réseau dans Yoonbi, relevés dans la base le
// 1er décembre 2026 (un arrêt partagé compte pour chaque réseau qui le
// dessert). Tarifs tels que l'app les calcule (services/fares.ts).
const NETWORKS: { op: NetworkOp; name: string; detail: string; fare: string; color: string; text: string }[] = [
  { op: 'BRT', name: 'Sunu BRT', detail: '2 lignes, 24 stations', fare: '400 à 500 F', color: 'var(--color-brt)', text: 'text-brt' },
  { op: 'DDD', name: 'Dakar Dem Dikk', detail: '13 lignes, 71 arrêts', fare: '≈ 150 à 250 F', color: 'var(--color-ddd)', text: 'text-[#6d8ff0]' },
  { op: 'AFTU', name: 'Tata AFTU', detail: '16 lignes, 26 arrêts', fare: '≈ 150 à 300 F', color: 'var(--color-aftu)', text: 'text-aftu' },
  { op: 'TER', name: 'TER', detail: '1 ligne, 14 gares', fare: '500 F par zone', color: 'var(--color-ter)', text: 'text-[#a78bfa]' },
]
// Position de chaque nom par rapport à son arrêt (décalage, alignement).
const LABEL_PLACE: Record<string, { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }> = {
  Dakar: { dx: -12, dy: 22, anchor: 'end' },
  Guédiawaye: { dx: 12, dy: 5, anchor: 'start' },
  Rufisque: { dx: 0, dy: 26, anchor: 'middle' },
  Diamniadio: { dx: 0, dy: -14, anchor: 'middle' },
  'Aéroport AIBD': { dx: -14, dy: 5, anchor: 'end' },
}
const COLOR: Record<NetworkOp, string> = Object.fromEntries(NETWORKS.map((n) => [n.op, n.color])) as Record<NetworkOp, string>

// La carte du réseau tel qu'il est en base : chaque ligne se trace à
// l'arrivée à l'écran, puis les arrêts apparaissent. Survoler un réseau (dans
// la légende ou sur la carte) le met en avant.
export default function About() {
  const map = useRef<HTMLDivElement>(null)
  const [focus, setFocus] = useState<NetworkOp | null>(null)

  useEffect(() => {
    const el = map.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute('data-shown', '')
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const dim = (op: NetworkOp) => focus !== null && focus !== op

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
              Voici le réseau tel qu'il est dans Yoonbi : chaque ligne, chaque arrêt, chaque gare. L'app les combine
              pour trouver votre trajet.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14 overflow-hidden rounded-[2.5rem] bg-black text-white dark:ring-1 dark:ring-white/10">
          <div ref={map} className="net-map relative px-4 py-10 sm:px-12 sm:py-14">
            <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
            <svg viewBox={NETWORK_VIEWBOX} className="h-auto w-full min-w-[46rem] sm:min-w-0" role="img" aria-label="Carte des 122 arrêts et gares de Yoonbi et des lignes au parcours connu, de Dakar à l'aéroport AIBD">
              {NETWORK_LINES.map((l, i) => (
                <g
                  key={`${l.op}-${l.code}`}
                  onPointerEnter={() => setFocus(l.op)}
                  onPointerLeave={() => setFocus(null)}
                  className="transition-opacity duration-300"
                  style={{ opacity: dim(l.op) ? 0.12 : 1 }}
                >
                  {/* Zone de survol plus large que le trait visible. */}
                  <path d={l.d} fill="none" stroke="transparent" strokeWidth={14} />
                  <path
                    d={l.d}
                    pathLength={1}
                    fill="none"
                    stroke={COLOR[l.op]}
                    strokeWidth={l.op === 'TER' || l.op === 'BRT' ? 3.4 : 2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="net-line"
                    style={{ ['--d' as string]: `${i * 120}ms` }}
                  />
                </g>
              ))}
              {NETWORK_STOPS.map((s, i) => (
                <circle
                  key={i}
                  cx={s.x}
                  cy={s.y}
                  r={s.op === 'AFTU' ? 3.4 : 2.8}
                  fill={s.op === 'AFTU' ? COLOR[s.op] : '#111111'}
                  stroke={COLOR[s.op]}
                  strokeWidth={1.6}
                  className="net-stop transition-opacity duration-300"
                  style={{ ['--d' as string]: `${1400 + (i % 40) * 18}ms`, opacity: dim(s.op) ? 0.1 : undefined }}
                />
              ))}
              {NETWORK_LABELS.map((l) => {
                const place = LABEL_PLACE[l.label]
                return (
                  <text
                    key={l.label}
                    x={l.x + place.dx}
                    y={l.y + place.dy}
                    textAnchor={place.anchor}
                    className="net-stop fill-white/55 font-sans text-[12px] font-medium"
                    style={{ ['--d' as string]: '1800ms' }}
                  >
                    {l.label}
                  </text>
                )
              })}
            </svg>
            </div>
            <p className="mt-4 text-xs text-white/40 sm:hidden">Faites glisser la carte jusqu'à l'aéroport AIBD.</p>
          </div>

          {/* La légende, une colonne par réseau. */}
          <div className="grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {NETWORKS.map((n) => (
              <button
                key={n.op}
                type="button"
                onPointerEnter={() => setFocus(n.op)}
                onPointerLeave={() => setFocus(null)}
                onFocus={() => setFocus(n.op)}
                onBlur={() => setFocus(null)}
                className={`border-white/10 px-7 py-7 text-left transition-[opacity,background-color] duration-300 not-last:border-b hover:bg-white/[0.04] sm:not-last:border-b-0 sm:[&:nth-child(-n+2)]:border-b lg:border-r lg:[&:nth-child(-n+2)]:border-b-0 lg:last:border-r-0 ${
                  dim(n.op) ? 'opacity-40' : ''
                }`}
              >
                <span aria-hidden className="block h-1 w-10 rounded-full" style={{ background: n.color }} />
                <span className={`mt-5 block font-display text-xl font-semibold tracking-[-0.03em] ${n.text}`}>{n.name}</span>
                <span className="mt-2 block text-[0.9375rem] text-white/70">{n.detail}</span>
                <span className="mt-1 block text-[0.9375rem] text-white/45">Ticket {n.fare}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <p className="mt-5 text-sm text-fg/50">
            Carte tirée de la base Yoonbi : les 122 arrêts et gares, et les lignes dont le parcours est connu (tracé réel
            OpenStreetMap pour le BRT, le TER et quatre lignes Dakar Dem Dikk). ≈ : prix estimé selon la distance.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
