// Bandeau qui défile : les réseaux couverts, chacun avec sa couleur dans
// l'app, puis des stations réelles du BRT et du TER. Le contenu est doublé
// pour boucler sans saut.
const ITEMS: { label: string; color: string }[] = [
  { label: 'BRT', color: 'bg-brt' },
  { label: 'Dakar Dem Dikk', color: 'bg-ddd' },
  { label: 'Tata AFTU', color: 'bg-aftu' },
  { label: 'TER', color: 'bg-ter' },
  { label: 'Préfecture de Guédiawaye', color: 'bg-brt' },
  { label: 'Liberté 6', color: 'bg-brt' },
  { label: 'Place de la Nation', color: 'bg-brt' },
  { label: 'Petersen', color: 'bg-brt' },
  { label: 'Gare TER Dakar', color: 'bg-ter' },
  { label: 'Thiaroye', color: 'bg-ter' },
  { label: 'Rufisque', color: 'bg-ter' },
  { label: 'Diamniadio', color: 'bg-ter' },
  { label: 'AIBD', color: 'bg-ter' },
]

export default function Marquee() {
  const items = [...ITEMS, ...ITEMS]
  return (
    <div className="overflow-hidden border-y border-fg/10 py-6" aria-label="Réseaux et stations couverts par Yoonbi">
      <ul className="animate-marquee flex w-max hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <li
            key={`${item.label}-${i}`}
            aria-hidden={i >= ITEMS.length}
            className="flex items-center gap-3 pr-12 font-display text-xl font-semibold tracking-[-0.03em] whitespace-nowrap sm:text-2xl"
          >
            <span className={`h-3 w-3 shrink-0 rounded-full ${item.color}`} aria-hidden />
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
