import { useEffect, useRef, type ElementType } from 'react'

export type Part = { text: string; className?: string }

type Props = {
  as?: ElementType
  parts: Part[]
  className?: string
  id?: string
  /** Dévoile au chargement (haut de page) plutôt qu'à l'arrivée à l'écran. */
  immediate?: boolean
  /** Décalage de départ, en nombre de mots. */
  offset?: number
}

// Un titre dont les mots remontent un à un derrière un masque, à l'arrivée à
// l'écran. Le texte reste lisible et sélectionnable comme un titre normal.
export default function Words({ as: Tag = 'h2', parts, className = '', id, immediate = false, offset = 0 }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (immediate) {
      const frame = requestAnimationFrame(() => el.setAttribute('data-shown', ''))
      return () => cancelAnimationFrame(frame)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute('data-shown', '')
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [immediate])

  let index = offset
  return (
    <Tag ref={ref} id={id} className={className}>
      {parts.map((part, p) =>
        part.text.split(' ').map((word, w) => {
          const i = index++
          return (
            <span key={`${p}-${w}`}>
              <span className="word">
                <span className={part.className} style={{ ['--i' as string]: i }}>
                  {word}
                </span>
              </span>{' '}
            </span>
          )
        }),
      )}
    </Tag>
  )
}
