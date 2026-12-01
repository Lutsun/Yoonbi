import type { CSSProperties } from 'react'
import type { Screen } from '../config/screens'

export type PhoneTheme = 'auto' | 'light' | 'dark'

type Props = {
  /** Un écran seul, ou plusieurs écrans dont un seul est affiché (`active`). */
  screen?: Screen
  screens?: Screen[]
  active?: number
  /** « fade » : fondu sur place ; « slide » : l'écran glisse, comme une page qui tourne. */
  mode?: 'fade' | 'slide'
  /** « auto » suit le thème du site ; « light » / « dark » forcent celui de l'app. */
  theme?: PhoneTheme
  /** « thin » : contour fin, comme le cadre des captures de l'app. */
  bezel?: 'regular' | 'thin'
  className?: string
  style?: CSSProperties
  /** Premier écran visible : chargé tout de suite plutôt qu'à l'approche. */
  priority?: boolean
}

// Un iPhone sobre autour de vraies captures de l'app, toujours affichées en
// entier (même proportion que l'écran de l'iPhone). Les captures contiennent
// déjà la barre d'état et l'îlot dynamique.
export default function Phone({
  screen,
  screens,
  active = 0,
  mode = 'fade',
  theme = 'auto',
  bezel = 'regular',
  className = '',
  style,
  priority = false,
}: Props) {
  const list = screens ?? (screen ? [screen] : [])

  const lightClass = theme === 'auto' ? 'dark:hidden' : theme === 'dark' ? 'hidden' : ''
  const darkClass = theme === 'auto' ? 'hidden dark:block' : theme === 'light' ? 'hidden' : ''

  const placement = (i: number) => {
    if (i === active) return 'translate-x-0 scale-100 opacity-100'
    if (mode === 'fade') return 'scale-[1.04] opacity-0'
    return i < active ? '-translate-x-[18%] scale-95 opacity-0' : 'translate-x-[18%] scale-95 opacity-0'
  }

  return (
    <div
      className={`${bezel === 'thin' ? 'rounded-[12.8%/5.95%] p-[1.2%]' : 'rounded-[14%/6.5%] p-[2.6%]'} bg-black shadow-[0_50px_90px_-40px_rgba(17,17,17,0.55)] ring-1 ring-black/10 dark:shadow-[0_50px_90px_-40px_rgba(0,0,0,0.95)] dark:ring-white/15 ${className}`}
      style={style}
    >
      <div
        className={`relative aspect-[860/1864] overflow-hidden bg-black ${bezel === 'thin' ? 'rounded-[11.8%/5.45%]' : 'rounded-[11.6%/5.35%]'}`}
      >
        {list.map((s, i) => {
          const shown = i === active
          const single = s.light === s.dark
          const img = (src: string, cls: string, lazy: boolean) => (
            <img
              src={src}
              alt={shown ? s.alt : ''}
              width={860}
              height={1864}
              loading={lazy ? 'lazy' : 'eager'}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-top ${cls}`}
            />
          )
          return (
            <div
              key={s.light + i}
              aria-hidden={!shown}
              className={`absolute inset-0 transition-[opacity,translate,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${placement(i)}`}
            >
              {single
                ? img(s.light, '', !(priority && i === 0))
                : (
                  <>
                    {img(s.light, lightClass, !(priority && i === 0))}
                    {img(s.dark, darkClass, true)}
                  </>
                )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
