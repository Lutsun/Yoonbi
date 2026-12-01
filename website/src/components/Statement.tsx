import { useEffect, useRef } from 'react'

type Segment = { text: string; color?: string }

// Une phrase qui s'allume mot après mot pendant qu'on la fait défiler, les
// réseaux dans leur couleur. Remplace un long paragraphe de présentation.
const SEGMENTS: Segment[] = [
  { text: 'À Dakar, on se déplace en' },
  { text: 'BRT,', color: 'text-brt' },
  { text: 'en bus' },
  { text: 'Dakar Dem Dikk,', color: 'text-ddd dark:text-[#7c9cf5]' },
  { text: 'en' },
  { text: 'Tata', color: 'text-aftu' },
  { text: 'et en' },
  { text: 'TER.', color: 'text-ter dark:text-[#a78bfa]' },
  { text: 'Yoonbi réunit les quatre réseaux dans une seule application, pour savoir où attendre, quelle ligne prendre, combien payer et' },
  { text: 'où descendre.', color: 'text-green' },
]

export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '1')
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 quand le haut du texte entre par le bas, 1 quand son bas atteint
      // le milieu de l'écran.
      const p = (vh * 0.9 - rect.top) / (rect.height + vh * 0.4)
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(3))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const words = SEGMENTS.flatMap((s) => s.text.split(' ').map((w) => ({ w, color: s.color })))
  const n = words.length

  return (
    <section aria-label="Yoonbi en une phrase" className="border-y border-fg/10">
      <div className="mx-auto max-w-5xl px-5 py-24 sm:px-8 sm:py-32">
        <p
          ref={ref}
          className="font-display text-[clamp(1.5rem,3.2vw,2.6rem)] leading-[1.2] font-semibold tracking-[-0.035em]"
          style={{ ['--n' as string]: n }}
        >
          {words.map(({ w, color }, i) => (
            <span key={i}>
              <span
                className={color ?? ''}
                style={{
                  ['--i' as string]: i,
                  opacity: 'clamp(0.14, calc(var(--p, 0) * var(--n) * 1.15 - var(--i)), 1)',
                  transition: 'opacity 0.25s linear',
                }}
              >
                {w}
              </span>{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
