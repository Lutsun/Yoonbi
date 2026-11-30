import { ChevronRight, Search } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { appConfig } from '../config/appConfig'
import { SCREENS } from '../config/screens'
import Button from './Button'
import Phone from './Phone'

// Les réseaux, avec la couleur que l'app leur donne sur la carte.
const CHIPS = [
  { label: 'BRT', color: 'bg-brt', pos: 'top-[7%] left-[4%]', delay: '0.9s' },
  { label: 'Dakar Dem Dikk', color: 'bg-ddd', pos: 'top-[20%] right-[3%]', delay: '1.05s' },
  { label: 'Tata AFTU', color: 'bg-aftu', pos: 'bottom-[12%] left-[3%]', delay: '1.2s' },
  { label: 'TER', color: 'bg-ter', pos: 'bottom-[20%] right-[4%]', delay: '1.35s' },
]

export default function Hero() {
  // Profondeur au défilement : les téléphones latéraux remontent plus vite
  // que celui du centre. Une variable CSS mise à jour une fois par image.
  const stage = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const p = Math.min(1, window.scrollY / 700)
      stage.current?.style.setProperty('--hp', String(p))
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
    <section id="accueil" className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 pt-10 pb-20 sm:px-8 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        {/* Le texte est calé vers le haut du panneau, pas centré dessus. */}
        <div className="lg:col-span-5 lg:pt-10">
          <h1
            className="animate-rise text-[clamp(2.75rem,6vw,4.6rem)] leading-[1.03] font-semibold tracking-[-0.045em]"
          >
            Le Sénégal se déplace <span className="text-green">autrement.</span>
          </h1>
          <p className="animate-rise mt-6 max-w-[34rem] text-lg leading-relaxed text-fg/65 [animation-delay:0.1s] sm:text-xl">
            Yoonbi vous accompagne dans vos trajets en transport en commun à Dakar : les arrêts autour de vous, le
            meilleur trajet avec son prix, et le guidage jusqu'à destination.
          </p>
          <div className="animate-rise mt-9 flex flex-col gap-3 [animation-delay:0.2s] sm:flex-row">
            <Button>Essayer Yoonbi</Button>
            <Button href="#comment-ca-marche" variant="outline">
              Voir comment ça marche
            </Button>
          </div>
          {/* La barre de recherche de l'app, telle qu'on la voit sur la carte :
              elle ouvre Yoonbi. */}
          <a
            href={appConfig.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-rise group mt-10 flex max-w-[28rem] items-center gap-4 rounded-[1.25rem] border border-fg/10 bg-bg p-3 pr-4 shadow-[0_18px_40px_-24px_rgba(17,17,17,0.35)] transition-colors [animation-delay:0.3s] hover:border-green/50"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-green/12 text-green-deep">
              <Search size={20} strokeWidth={2.2} aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg font-semibold tracking-[-0.02em]">Où allez-vous ?</span>
              <span className="block text-sm text-fg/55">Bus, correspondances, prix</span>
            </span>
            <ChevronRight size={20} className="text-fg/40 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>

        {/* Trois écrans de l'app en éventail, sur un panneau vert pâle, avec les
            réseaux couverts autour. */}
        <div className="lg:col-span-7">
          <div
            ref={stage}
            className="relative mx-auto h-[33rem] max-w-[40rem] overflow-hidden rounded-[2.5rem] bg-[#e8f8ee] sm:h-[43rem] dark:bg-[#11261a]"
          >
            {/* Les téléphones tiennent entièrement dans le panneau : aucune
                capture n'est coupée. */}
            <div className="absolute inset-x-0 top-8 flex justify-center sm:top-12">
              <div className="relative w-[13.5rem] sm:w-[16.5rem]">
                <Phone
                  screen={SCREENS.lines}
                  className="animate-rise absolute top-12 right-[60%] hidden w-[86%] -rotate-[8deg] [animation-delay:0.35s] sm:block"
                  style={{ translate: '0 calc(var(--hp, 0) * -50px)' }}
                />
                <Phone
                  screen={SCREENS.detail}
                  className="animate-rise absolute top-12 left-[60%] hidden w-[86%] rotate-[8deg] [animation-delay:0.5s] sm:block"
                  style={{ translate: '0 calc(var(--hp, 0) * -50px)' }}
                />
                <Phone
                  screen={SCREENS.network}
                  priority
                  className="animate-rise relative z-10 [animation-delay:0.2s]"
                  style={{ translate: '0 calc(var(--hp, 0) * 24px)' }}
                />
              </div>
            </div>

            {CHIPS.map((chip) => (
              <span
                key={chip.label}
                className={`animate-rise absolute z-20 hidden sm:block ${chip.pos}`}
                style={{ animationDelay: chip.delay }}
              >
                <span
                  className="animate-float flex items-center gap-2 rounded-full bg-white py-2 pr-4 pl-2.5 text-sm font-semibold text-black shadow-[0_12px_30px_-12px_rgba(17,17,17,0.35)]"
                  style={{ animationDelay: chip.delay }}
                >
                  <span className={`h-3 w-3 rounded-full ${chip.color}`} aria-hidden />
                  {chip.label}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
