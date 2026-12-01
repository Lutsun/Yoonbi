import { useEffect, useRef, useState } from 'react'
import { SCREENS, type Screen } from '../config/screens'
import Phone from './Phone'
import Reveal from './Reveal'
import { scrollToY } from '../lib/smooth'
import Words from './Words'

type Step = {
  short: string
  title: string
  text: string
  screen: Screen
  /** Pastille posée à côté du téléphone : une valeur réelle de l'écran. */
  note: { label: string; value: string; side: string }
  /** Couleur du numéro et du trait de la pastille. */
  ink: string
  bar: string
  stage: string
}

// Les quatre étapes d'un trajet, dans l'ordre où on les vit dans l'app (d'où
// la numérotation), sur le trajet Liberté 6 → Place de la Nation.
const STEPS: Step[] = [
  {
    short: 'Destination',
    title: 'Indiquez votre destination',
    text: 'Votre position sert de point de départ. Tapez un arrêt, un quartier ou un lieu : Yoonbi suggère aussi les arrêts les plus proches, avec la distance à pied.',
    screen: SCREENS.search,
    note: { label: 'Arrêt le plus proche', value: 'Liberté 6, à 192 m', side: 'top-[80%] -left-[24%]' },
    ink: 'text-green',
    bar: 'bg-green',
    stage: 'bg-[#e8f8ee] dark:bg-[#10241a]',
  },
  {
    short: 'Trajets',
    title: 'Comparez les trajets',
    text: 'Durée totale, prix, minutes de marche, correspondances : chaque trajet est résumé, et le plus adapté est marqué « Recommandé ».',
    screen: SCREENS.options,
    note: { label: 'Vers l’UCAD, deux trajets', value: '≈ 150 F ou ≈ 550 F', side: 'top-[60%] -right-[24%]' },
    ink: 'text-brt',
    bar: 'bg-brt',
    stage: 'bg-[#e3f6f4] dark:bg-[#0c2422]',
  },
  {
    short: 'Étapes',
    title: 'Vérifiez chaque étape',
    text: 'Où marcher, quelle ligne prendre et dans quelle direction, où descendre, combien coûte le ticket : tout est détaillé avant de partir.',
    screen: SCREENS.detail,
    note: { label: 'Prendre le B1', value: 'Direction Petersen', side: 'top-[85%] -left-[24%]' },
    ink: 'text-ddd dark:text-[#7c9cf5]',
    bar: 'bg-ddd',
    stage: 'bg-[#e9effd] dark:bg-[#121a33]',
  },
  {
    short: 'Guidage',
    title: 'Laissez-vous guider',
    text: "Yoonbi suit votre position, compte les arrêts restants et vous prévient avant de descendre, jusqu'à « Vous êtes arrivé à destination ».",
    screen: SCREENS.nav,
    note: { label: 'Descendre à Place de la Nation', value: 'Encore 4 arrêts', side: 'top-[46%] -right-[26%]' },
    ink: 'text-ter dark:text-[#a78bfa]',
    bar: 'bg-ter',
    stage: 'bg-[#f1ebfe] dark:bg-[#1c1433]',
  },
]

const SCREEN_LIST = STEPS.map((s) => s.screen)

function NoteCard({ step, shown }: { step: Step; shown: boolean }) {
  return (
    <div
      aria-hidden={!shown}
      className={`absolute z-20 w-[13rem] overflow-hidden rounded-2xl bg-white py-3.5 pr-4 pl-5 text-black shadow-[0_24px_50px_-20px_rgba(17,17,17,0.45)] ring-1 ring-black/5 transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        step.note.side
      } ${shown ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
    >
      <span aria-hidden className={`absolute inset-y-0 left-0 w-1.5 ${step.bar}`} />
      <p className="truncate text-xs text-black/55">{step.note.label}</p>
      <p className="mt-0.5 truncate font-semibold">{step.note.value}</p>
    </div>
  )
}

export default function HowItWorks() {
  const [active, setActive] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const bars = useRef<(HTMLSpanElement | null)[]>([])

  // Grand écran : la section reste épinglée pendant qu'on fait défiler une
  // hauteur de plusieurs écrans. La progression choisit l'étape et remplit les
  // barres du haut, une mise à jour par image.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = track.current
      if (!el || el.offsetParent === null) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const p = Math.min(1, Math.max(0, -rect.top / total))
      const exact = p * STEPS.length
      bars.current.forEach((bar, i) => {
        if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, exact - i))})`
      })
      setActive(Math.min(STEPS.length - 1, Math.floor(exact)))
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

  const goTo = (i: number) => {
    const el = track.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const total = el.offsetHeight - window.innerHeight
    scrollToY(top + total * ((i + 0.35) / STEPS.length))
  }

  const step = STEPS[active]

  return (
    <section id="comment-ca-marche" aria-labelledby="ccm-titre">
      <div className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="max-w-3xl">
          <Words
            id="ccm-titre"
            parts={[{ text: 'Comment ça' }, { text: 'marche.', className: 'text-green' }]}
            className="text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
          />
          <Reveal>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/60">
              De vrais écrans de Yoonbi, au départ de Liberté 6, tels que vous les vivez dans l'application.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Grand écran : scène épinglée. */}
      <div ref={track} className="relative hidden lg:block" style={{ height: `${STEPS.length * 85 + 40}vh` }}>
        <div className="sticky top-16 h-[calc(100vh-4rem)]">
          <div className="mx-auto grid h-full max-w-7xl grid-cols-12 items-center gap-10 px-8">
            <div className="col-span-5">
              {/* Barres de progression, une par étape, cliquables. */}
              <ol className="grid grid-cols-4 gap-3">
                {STEPS.map((s, i) => (
                  <li key={s.short}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={active === i ? 'step' : undefined}
                      className="group w-full text-left"
                    >
                      <span className="block h-1 overflow-hidden rounded-full bg-fg/10">
                        <span
                          ref={(el) => {
                            bars.current[i] = el
                          }}
                          className="block h-full origin-left rounded-full bg-green"
                          style={{ transform: 'scaleX(0)' }}
                        />
                      </span>
                      <span
                        className={`mt-3 block text-sm font-medium transition-colors ${
                          active === i ? 'text-fg' : 'text-fg/45 group-hover:text-fg/75'
                        }`}
                      >
                        {i + 1}. {s.short}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>

              {/* Le texte de l'étape, qui glisse à chaque changement. */}
              <div className="relative mt-12 h-[20rem]">
                {STEPS.map((s, i) => (
                  <div
                    key={s.title}
                    aria-hidden={active !== i}
                    className={`absolute inset-0 transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active === i
                        ? 'translate-y-0 opacity-100'
                        : i < active
                          ? '-translate-y-6 opacity-0'
                          : 'translate-y-6 opacity-0'
                    }`}
                  >
                    <span className={`block font-display text-[3.25rem] leading-none font-semibold tracking-[-0.05em] ${s.ink}`}>
                      0{i + 1}
                    </span>
                    <h3 className="mt-5 text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.1] font-semibold tracking-[-0.035em]">
                      {s.title}
                    </h3>
                    <p className="mt-5 max-w-md text-lg leading-relaxed text-fg/65">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-7">
              <div
                className={`relative mx-auto flex h-[min(46rem,calc(100vh-7rem))] items-center justify-center overflow-hidden rounded-[3rem] transition-colors duration-700 ${step.stage}`}
              >
                <div className="relative w-[calc((min(46rem,100vh_-_7rem)_-_5rem)/2.11)]">
                  <Phone screens={SCREEN_LIST} active={active} mode="slide" />
                  {STEPS.map((s, i) => (
                    <NoteCard key={s.title} step={s} shown={active === i} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Téléphone et tablette : les étapes l'une sous l'autre, écrans entiers. */}
      <ol className="mx-auto max-w-7xl space-y-16 px-5 pt-14 pb-24 sm:px-8 sm:pb-32 lg:hidden">
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.title}>
            <span className={`block font-display text-4xl leading-none font-semibold tracking-[-0.05em] ${s.ink}`}>0{i + 1}</span>
            <h3 className="mt-3 text-[1.6rem] leading-tight font-semibold tracking-[-0.03em]">{s.title}</h3>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg/65">{s.text}</p>
            <div className={`mt-8 flex justify-center rounded-[2rem] px-6 py-10 ${s.stage}`}>
              <Phone screen={s.screen} className="w-[min(16rem,70vw)]" />
            </div>
          </Reveal>
        ))}
      </ol>

      <div className="hidden h-24 lg:block" />
    </section>
  )
}
