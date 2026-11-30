import { BusFront, Clock3, MapPinned, Moon, Navigation, TrainFront, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// Bandeau qui défile : les réseaux couverts, chacun dans sa couleur de l'app,
// et ce que Yoonbi apporte à chaque trajet. Le contenu est doublé pour boucler
// sans saut.
type Item = { label: string; icon: LucideIcon; color: string }

const ITEMS: Item[] = [
  { label: 'Sunu BRT', icon: BusFront, color: 'bg-brt text-white' },
  { label: 'Arrêts à proximité', icon: MapPinned, color: 'bg-green text-black' },
  { label: 'Dakar Dem Dikk', icon: BusFront, color: 'bg-ddd text-white' },
  { label: 'Prix en FCFA', icon: Wallet, color: 'bg-green text-black' },
  { label: 'Tata AFTU', icon: BusFront, color: 'bg-aftu text-black' },
  { label: 'Durée du trajet', icon: Clock3, color: 'bg-green text-black' },
  { label: 'Train Express Régional', icon: TrainFront, color: 'bg-ter text-white' },
  { label: 'Guidage pas à pas', icon: Navigation, color: 'bg-green text-black' },
  { label: 'Thème clair et sombre', icon: Moon, color: 'bg-fg text-bg' },
]

export default function Marquee() {
  const items = [...ITEMS, ...ITEMS]
  return (
    <div className="overflow-hidden border-y border-fg/10 py-5" aria-label="Réseaux couverts et fonctions de Yoonbi">
      <ul className="animate-marquee flex w-max hover:[animation-play-state:paused]">
        {items.map(({ label, icon: Icon, color }, i) => (
          <li
            key={`${label}-${i}`}
            aria-hidden={i >= ITEMS.length}
            className="flex items-center gap-3 pr-12 font-display text-xl font-semibold tracking-[-0.03em] whitespace-nowrap sm:text-2xl"
          >
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${color}`}>
              <Icon size={17} strokeWidth={2.2} aria-hidden />
            </span>
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
