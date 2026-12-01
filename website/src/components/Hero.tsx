import { useEffect, useRef } from 'react'
import { SCREENS } from '../config/screens'
import { B1_PATH, B1_STOPS, B1_VIEWBOX } from '../data/b1Route'
import Button from './Button'
import Phone from './Phone'
import Words from './Words'

export default function Hero() {
  // Au défilement, les deux téléphones latéraux s'écartent et s'inclinent,
  // celui du centre recule légèrement : une variable CSS (--hp, de 0 à 1)
  // mise à jour une fois par image.
  const stage = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const el = stage.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (rect.height + window.innerHeight * 0.6) - 0.35) * 1.8)
      el.style.setProperty('--hp', p.toFixed(3))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section id="accueil" className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-8 sm:pt-20">
        <div className="mx-auto max-w-5xl text-center">
          <Words
            as="h1"
            immediate
            parts={[{ text: 'Le Sénégal se déplace' }, { text: 'autrement.', className: 'text-green' }]}
            className="text-[clamp(3rem,8.4vw,7.25rem)] leading-[0.98] font-semibold tracking-[-0.055em]"
          />
          <p className="animate-rise mx-auto mt-8 max-w-[36rem] text-lg leading-relaxed text-fg/60 [animation-delay:0.45s] sm:text-xl">
            Les arrêts autour de vous, le meilleur trajet avec son prix et le guidage jusqu'à destination, sur le BRT,
            Dakar Dem Dikk, Tata AFTU et le TER.
          </p>
          <div className="animate-rise mt-10 flex flex-col items-center justify-center gap-3 [animation-delay:0.6s] sm:flex-row">
            <Button>Essayer Yoonbi</Button>
            <Button href="#comment-ca-marche" variant="outline">
              Voir comment ça marche
            </Button>
          </div>
        </div>

        {/* La scène : trois vrais écrans, devant le tracé réel de la ligne B1
            du BRT qui se dessine au chargement. Les téléphones tiennent en
            entier, aucune capture n'est coupée. */}
        <div ref={stage} className="relative mx-auto mt-16 h-[34rem] max-w-5xl sm:mt-20 sm:h-[46rem]">
          <svg
            viewBox={B1_VIEWBOX}
            aria-hidden
            className="absolute top-[-6%] left-1/2 h-[112%] w-auto -translate-x-1/2 opacity-70 dark:opacity-60"
            fill="none"
          >
            <path
              d={B1_PATH}
              pathLength={1}
              stroke="var(--color-brt)"
              strokeOpacity={0.35}
              strokeWidth={5}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={1}
              className="animate-[draw_2.6s_cubic-bezier(0.65,0,0.35,1)_0.3s_both]"
            />
            {B1_STOPS.map((s, i) => (
              <circle
                key={s.name}
                cx={s.x}
                cy={s.y}
                r={7}
                fill="var(--color-bg)"
                stroke="var(--color-brt)"
                strokeOpacity={0.6}
                strokeWidth={4}
                className="animate-[rise_0.6s_ease-out_both]"
                style={{ animationDelay: `${0.4 + (i / B1_STOPS.length) * 2.4}s` }}
              />
            ))}
          </svg>

          {/* Ombre au sol, très douce. */}
          <div
            aria-hidden
            className="absolute bottom-0 left-1/2 h-16 w-[60%] -translate-x-1/2 rounded-[100%] bg-black/15 blur-2xl dark:bg-black/50"
          />

          <div className="absolute inset-x-0 top-0 flex justify-center">
            <div className="relative w-[min(15rem,64vw)] sm:w-[19rem]">
              <div
                className="absolute top-14 right-[58%] hidden w-[88%] sm:block"
                style={{
                  rotate: 'calc(-7deg - var(--hp, 0) * 6deg)',
                  translate: 'calc(var(--hp, 0) * -70px) calc(var(--hp, 0) * 20px)',
                }}
              >
                <Phone screen={SCREENS.lines} className="animate-rise [animation-delay:0.5s]" />
              </div>
              <div
                className="absolute top-14 left-[58%] hidden w-[88%] sm:block"
                style={{
                  rotate: 'calc(7deg + var(--hp, 0) * 6deg)',
                  translate: 'calc(var(--hp, 0) * 70px) calc(var(--hp, 0) * 20px)',
                }}
              >
                <Phone screen={SCREENS.detail} className="animate-rise [animation-delay:0.65s]" />
              </div>
              <div className="relative z-10" style={{ scale: 'calc(1 - var(--hp, 0) * 0.04)' }}>
                <Phone screen={SCREENS.network} priority className="animate-rise [animation-delay:0.35s]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
