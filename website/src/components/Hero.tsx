import { useEffect, useRef, useState } from 'react'
import { SCREENS } from '../config/screens'
import { B1_PATH, B1_STOPS, B1_VIEWBOX } from '../data/b1Route'
import Button from './Button'
import Phone from './Phone'

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null)
  const [moving, setMoving] = useState(false)

  // Un petit bus parcourt la vraie ligne B1 une fois le tracé dessiné ; il
  // reste immobile si le visiteur a demandé moins d'animations.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setMoving(true), 2600)
    return () => clearTimeout(t)
  }, [])

  // Au défilement, les téléphones latéraux s'écartent un peu (variable --hp).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      stage.current?.style.setProperty('--hp', Math.min(1, window.scrollY / 600).toFixed(3))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section id="accueil" className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-10 pb-20 sm:px-8 sm:pt-14 lg:min-h-[calc(100vh-4rem)] lg:grid-cols-12 lg:gap-8 lg:py-10">
        <div className="lg:col-span-5">
          <h1 className="text-[clamp(2.6rem,4.6vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.05em]">
            Le Sénégal se déplace <span className="text-green">autrement.</span>
          </h1>
          <p className="mt-7 max-w-[30rem] text-lg leading-relaxed text-fg/60">
            Yoonbi trouve le meilleur trajet en transport en commun à Dakar, vous donne son prix et vous guide jusqu'à
            destination. BRT, Dakar Dem Dikk, Tata AFTU et TER, dans une seule application.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button>Essayer Yoonbi</Button>
            <Button href="#comment-ca-marche" variant="outline">
              Voir comment ça marche
            </Button>
          </div>
          <p className="mt-10 text-sm text-fg/45">Gratuit, dans votre navigateur. Bientôt sur iPhone et Android.</p>
        </div>

        {/* La scène : la vraie ligne B1 du BRT, un bus qui la parcourt, et
            trois écrans réels de l'app, entièrement visibles. */}
        <div className="lg:col-span-7">
          <div
            ref={stage}
            className="relative mx-auto h-[34rem] max-w-[42rem] overflow-hidden rounded-[2.75rem] border border-fg/[0.07] bg-gradient-to-b from-[#ecf9f1] to-[#f7fbf9] sm:h-[42rem] lg:h-[min(44rem,calc(100vh-7rem))] dark:from-[#10241a] dark:to-[#0f1512]"
          >
            <svg viewBox={B1_VIEWBOX} aria-hidden fill="none" className="absolute top-[-4%] left-1/2 h-[108%] w-auto -translate-x-[46%]">
              <path
                d={B1_PATH}
                pathLength={1}
                stroke="var(--color-brt)"
                strokeOpacity={0.4}
                strokeWidth={6}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={1}
                className="animate-[draw_2.4s_cubic-bezier(0.65,0,0.35,1)_0.2s_both]"
              />
              {B1_STOPS.map((s, i) => (
                <circle
                  key={s.name}
                  cx={s.x}
                  cy={s.y}
                  r={8}
                  fill="var(--color-bg)"
                  stroke="var(--color-brt)"
                  strokeOpacity={0.7}
                  strokeWidth={4}
                  className="animate-[rise_0.5s_ease-out_both]"
                  style={{ animationDelay: `${0.3 + (i / B1_STOPS.length) * 2.2}s` }}
                />
              ))}
              {moving && (
                <circle r={15} fill="var(--color-brt)" stroke="var(--color-bg)" strokeWidth={5}>
                  <animateMotion dur="16s" repeatCount="indefinite" path={B1_PATH} rotate="auto" />
                </circle>
              )}
            </svg>

            <div className="absolute inset-x-0 top-10 flex justify-center sm:top-12">
              <div className="relative w-[min(14rem,58vw)] sm:w-[16.5rem] lg:w-[min(16.5rem,calc((100vh-14rem)/2.15))]">
                <div
                  className="absolute top-12 right-[56%] hidden w-[86%] sm:block"
                  style={{ rotate: 'calc(-8deg - var(--hp, 0) * 4deg)', translate: 'calc(var(--hp, 0) * -40px) 0' }}
                >
                  <Phone screen={SCREENS.lines} className="animate-[rise_1s_cubic-bezier(0.22,1,0.36,1)_0.55s_both]" />
                </div>
                <div
                  className="absolute top-12 left-[56%] hidden w-[86%] sm:block"
                  style={{ rotate: 'calc(8deg + var(--hp, 0) * 4deg)', translate: 'calc(var(--hp, 0) * 40px) 0' }}
                >
                  <Phone screen={SCREENS.detail} className="animate-[rise_1s_cubic-bezier(0.22,1,0.36,1)_0.7s_both]" />
                </div>
                <Phone
                  screen={SCREENS.network}
                  priority
                  className="relative z-10 animate-[rise_1.1s_cubic-bezier(0.22,1,0.36,1)_0.35s_both]"
                />

                {/* Deux cartes reprennent des valeurs réelles de l'app. */}
                <div className="absolute bottom-[20%] -left-[50%] z-20 hidden w-[12.5rem] animate-[rise_0.8s_cubic-bezier(0.22,1,0.36,1)_1.4s_both] rounded-2xl bg-white p-4 text-black shadow-[0_24px_50px_-20px_rgba(17,17,17,0.4)] ring-1 ring-black/5 lg:block">
                  <p className="text-xs text-black/50">Liberté 6 → Place de la Nation</p>
                  <div className="mt-2 flex items-end justify-between">
                    <p className="font-display text-2xl leading-none font-semibold tracking-[-0.04em]">25 min</p>
                    <span className="rounded-md bg-brt px-1.5 py-0.5 text-xs font-semibold text-white">B1</span>
                  </div>
                  <p className="mt-2 text-sm text-black/60">400 FCFA · direct</p>
                </div>
                <div className="absolute top-[22%] -right-[48%] z-20 hidden w-[12rem] animate-[rise_0.8s_cubic-bezier(0.22,1,0.36,1)_1.6s_both] rounded-2xl bg-white p-4 text-black shadow-[0_24px_50px_-20px_rgba(17,17,17,0.4)] ring-1 ring-black/5 lg:block">
                  <p className="text-xs text-black/50">Descendez à Place de la Nation</p>
                  <p className="mt-1 font-semibold">Encore 4 arrêts</p>
                  <span className="mt-3 block h-1 overflow-hidden rounded-full bg-black/10">
                    <span className="block h-full w-[45%] origin-left animate-[rise_1.4s_ease-out_2s_both] rounded-full bg-brt" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
