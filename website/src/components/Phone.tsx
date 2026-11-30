import type { CSSProperties } from 'react'
import type { Screen } from '../config/screens'

export type PhoneTheme = 'auto' | 'light' | 'dark'

type Props = {
  /** Un écran seul, ou plusieurs écrans dont un seul est affiché (`active`). */
  screen?: Screen
  screens?: Screen[]
  active?: number
  /** « auto » suit le thème du site ; « light » / « dark » forcent celui de l'app. */
  theme?: PhoneTheme
  className?: string
  style?: CSSProperties
  /** Premier écran visible : chargé tout de suite plutôt qu'à l'approche. */
  priority?: boolean
}

// Un iPhone sobre autour de vraies captures de l'app. Avec plusieurs écrans,
// on passe de l'un à l'autre en fondu, comme dans l'application. Les captures
// contiennent déjà la barre d'état et l'îlot dynamique.
export default function Phone({ screen, screens, active = 0, theme = 'auto', className = '', style, priority = false }: Props) {
  const list = screens ?? (screen ? [screen] : [])

  const lightClass = theme === 'auto' ? 'dark:hidden' : theme === 'dark' ? 'hidden' : ''
  const darkClass = theme === 'auto' ? 'hidden dark:block' : theme === 'light' ? 'hidden' : ''

  return (
    <div
      className={`rounded-[14%/6.6%] bg-black p-[2.6%] shadow-[0_40px_80px_-40px_rgba(17,17,17,0.5)] ring-1 ring-black/10 dark:shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] dark:ring-white/15 ${className}`}
      style={style}
    >
      <div className="relative aspect-[860/1864] overflow-hidden rounded-[11.5%/5.4%] bg-black">
        {list.map((s, i) => {
          const shown = i === active
          return (
            <div
              key={s.light}
              aria-hidden={!shown}
              className={`absolute inset-0 transition-[opacity,scale] duration-500 ease-out ${
                shown ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
              }`}
            >
              <img
                src={s.light}
                alt={shown ? s.alt : ''}
                width={860}
                height={1864}
                loading={priority && i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={`block h-full w-full object-cover ${lightClass}`}
              />
              <img
                src={s.dark}
                alt={shown ? s.alt : ''}
                width={860}
                height={1864}
                loading="lazy"
                decoding="async"
                className={`block h-full w-full object-cover ${darkClass}`}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
