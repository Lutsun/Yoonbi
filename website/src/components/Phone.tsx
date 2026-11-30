import type { Screen } from '../config/screens'

type Props = {
  screen: Screen
  className?: string
  /** Premier écran visible : chargé tout de suite plutôt qu'à l'approche. */
  priority?: boolean
}

// Un iPhone sobre autour d'une vraie capture : contour noir, coins arrondis,
// une ombre discrète en clair, un simple filet en sombre. La capture contient
// déjà la barre d'état et l'îlot dynamique.
export default function Phone({ screen, className = '', priority = false }: Props) {
  const img = 'block h-auto w-full'
  return (
    <div
      className={`rounded-[14%/6.6%] bg-black p-[2.6%] shadow-[0_40px_80px_-40px_rgba(17,17,17,0.45)] ring-1 ring-black/10 dark:shadow-none dark:ring-white/15 ${className}`}
    >
      <div className="overflow-hidden rounded-[11.5%/5.4%]">
        <img
          src={screen.light}
          alt={screen.alt}
          width={860}
          height={1864}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`${img} dark:hidden`}
        />
        <img
          src={screen.dark}
          alt={screen.alt}
          width={860}
          height={1864}
          loading="lazy"
          decoding="async"
          className={`${img} hidden dark:block`}
        />
      </div>
    </div>
  )
}
