import { MARQUEE_ITEMS } from '../config/network'

// Bandeau qui défile : les réseaux et les stations que YOONBI couvre. Le
// contenu est doublé pour boucler sans saut ; il s'arrête si le visiteur a
// demandé moins d'animations.
export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div className="relative overflow-hidden border-y border-fg/10 bg-surface py-5" aria-label="Réseaux et stations couverts par YOONBI">
      <ul className="flex w-max animate-[marquee_48s_linear_infinite] motion-reduce:animate-none">
        {items.map((item, i) => (
          <li
            key={`${item}-${i}`}
            aria-hidden={i >= MARQUEE_ITEMS.length}
            className="flex items-center gap-10 pr-10 text-[1.375rem] font-extrabold tracking-[-0.03em] whitespace-nowrap text-fg/80 sm:text-[1.75rem]"
          >
            {item}
            <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-brand" />
          </li>
        ))}
      </ul>
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-surface to-transparent" />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-surface to-transparent" />
    </div>
  )
}
