import { useEffect, useRef, type PointerEvent } from 'react'
import poster from '../assets/images/yoonbi-affiche.webp'
import Button from './Button'
import Reveal from './Reveal'
import Words from './Words'

// L'affiche officielle, au centre d'un grand cadre noir. Elle arrive inclinée
// vers l'arrière et se redresse à mesure qu'on fait défiler (variable --sp),
// puis suit légèrement la souris. Derrière elle, des ondes vertes, comme un
// signal : l'app arrive bientôt sur les stores.
export default function AppPoster() {
  const frame = useRef<HTMLDivElement>(null)
  const tilt = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = frame.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--sp', '1')
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = (window.innerHeight - r.top) / (window.innerHeight * 0.85)
      el.style.setProperty('--sp', Math.min(1, Math.max(0, p)).toFixed(3))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !tilt.current) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    tilt.current.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`
  }
  const onLeave = () => {
    if (tilt.current) tilt.current.style.transform = ''
  }

  return (
    <section aria-labelledby="affiche-titre" className="px-3 py-24 sm:px-5 sm:py-32">
      <div
        ref={frame}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative isolate mx-auto max-w-[96rem] overflow-hidden rounded-[2rem] bg-black px-6 pt-20 pb-16 text-white sm:rounded-[2.75rem] sm:px-12 sm:pt-28 dark:ring-1 dark:ring-white/10"
      >
        {/* Lueur et ondes derrière l'affiche. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-[58%] left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green/30 blur-[130px]" />
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="absolute top-[58%] left-1/2 aspect-square w-[26rem] -translate-x-1/2 -translate-y-1/2 animate-[ripple_6s_cubic-bezier(0.22,1,0.36,1)_infinite] rounded-full border border-green/40 sm:w-[34rem]"
              style={{ animationDelay: `${i * 1.5}s` }}
            />
          ))}
        </div>

        <div className="mx-auto max-w-2xl text-center">
          <Words
            id="affiche-titre"
            parts={[{ text: 'Bientôt dans votre' }, { text: 'poche.', className: 'text-green' }]}
            className="text-[clamp(2.2rem,4.4vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.05em]"
          />
          <Reveal>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-white/65">
              L'application mobile Yoonbi arrive bientôt sur les stores. En attendant, elle fonctionne déjà dans votre
              navigateur, sans rien installer.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-16 grid items-center gap-12 lg:mt-20 lg:grid-cols-[1fr_auto_1fr] lg:gap-16">
          <Reveal className="order-2 text-center lg:order-1 lg:text-right">
            <p className="font-display text-2xl font-semibold tracking-[-0.03em]">iPhone</p>
            <p className="mt-2 text-white/55">Bientôt sur l’App Store</p>
          </Reveal>

          {/* L'affiche : perspective, redressement au défilement, inclinaison
              à la souris. */}
          <div className="order-1 mx-auto w-[min(21rem,78vw)] [perspective:1400px] lg:order-2 lg:w-[24rem]">
            <div
              style={{
                transform:
                  'translateY(calc((1 - var(--sp, 1)) * 80px)) rotateX(calc((1 - var(--sp, 1)) * 32deg)) scale(calc(0.86 + var(--sp, 1) * 0.14))',
                opacity: 'calc(0.3 + var(--sp, 1) * 0.7)',
              }}
              className="[transform-style:preserve-3d]"
            >
              <div ref={tilt} className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                <img
                  src={poster}
                  alt="Affiche Yoonbi : « Trouvez votre chemin, gagnez du temps ! », une main tient un iPhone affichant la carte des arrêts de Dakar, avec la mention « Bientôt disponible »"
                  width={906}
                  height={1737}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full drop-shadow-[0_60px_70px_rgba(0,0,0,0.7)]"
                />
              </div>
            </div>
          </div>

          <Reveal delay={120} className="order-3 text-center lg:text-left">
            <p className="font-display text-2xl font-semibold tracking-[-0.03em]">Android</p>
            <p className="mt-2 text-white/55">Bientôt sur Google Play</p>
          </Reveal>
        </div>

        <Reveal className="mt-16 flex flex-col items-center gap-6 border-t border-white/10 pt-10 text-center lg:mt-20">
          <p className="text-lg text-white/75">
            <span className="font-semibold text-green">Disponible dès maintenant</span> dans votre navigateur, sur
            téléphone comme sur ordinateur.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button>Essayer Yoonbi</Button>
            <a
              href="#decouvrir"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:border-white/60"
            >
              Scanner le QR code
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
