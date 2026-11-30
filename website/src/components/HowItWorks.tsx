import { useEffect, useRef, useState } from 'react'
import { SCREENS } from '../config/screens'
import Phone from './Phone'
import Reveal from './Reveal'

// Les quatre étapes d'un trajet, dans l'ordre où on les vit dans l'app : d'où
// la numérotation. Chaque étape a son écran réel et sa couleur de réseau.
const STEPS = [
  {
    title: 'Indiquez votre destination',
    text: 'Votre position sert de point de départ. Tapez un arrêt, un quartier ou un lieu : Yoonbi vous suggère aussi les arrêts les plus proches, avec la distance à pied.',
    screen: SCREENS.search,
    dot: 'bg-green text-black',
    panel: 'bg-[#e8f8ee] dark:bg-[#11261a]',
  },
  {
    title: 'Comparez les trajets',
    text: 'Durée totale, prix, minutes de marche, correspondances : chaque trajet possible est résumé, et le plus adapté est marqué « Recommandé ».',
    screen: SCREENS.choose,
    dot: 'bg-brt text-white',
    panel: 'bg-[#e3f6f4] dark:bg-[#0d2624]',
  },
  {
    title: 'Vérifiez chaque étape',
    text: 'Où marcher, quelle ligne prendre et dans quelle direction, où descendre, combien coûte le ticket : tout le trajet est détaillé avant de partir.',
    screen: SCREENS.detail,
    dot: 'bg-ddd text-white',
    panel: 'bg-[#e9effd] dark:bg-[#131c35]',
  },
  {
    title: 'Laissez-vous guider',
    text: "Pendant le trajet, Yoonbi suit votre position, compte les arrêts restants et vous prévient avant de descendre, jusqu'à « Vous êtes arrivé à destination ».",
    screen: SCREENS.nav,
    dot: 'bg-ter text-white',
    panel: 'bg-[#f1ebfe] dark:bg-[#1d1534]',
  },
]

const SCREEN_LIST = STEPS.map((s) => s.screen)

export default function HowItWorks() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])

  // L'étape au milieu de l'écran devient l'étape active : le téléphone fixe
  // à droite change d'écran en même temps.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step))
        }
      },
      { rootMargin: '-48% 0px -48% 0px' },
    )
    stepRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const goTo = (i: number) => stepRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })

  return (
    <section id="comment-ca-marche" aria-labelledby="ccm-titre">
      <div className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32">
        <Reveal className="max-w-2xl">
          <h2 id="ccm-titre" className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.04em]">
            Comment ça <span className="text-green">marche ?</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-fg/65">
            Un trajet de Liberté 6 à la Place de la Nation, tel que vous le vivez dans l'application, en quatre étapes.
          </p>
        </Reveal>

        <div className="grid gap-10 pb-24 sm:pb-32 lg:grid-cols-2 lg:gap-16">
          <ol className="relative">
            {/* Le fil qui relie les étapes, rempli jusqu'à l'étape en cours. */}
            <span aria-hidden className="absolute top-[calc(35vh-5rem)] bottom-[calc(35vh-5rem)] left-6 hidden w-[3px] rounded-full bg-fg/10 lg:block" />
            <span
              aria-hidden
              className="absolute top-[calc(35vh-5rem)] left-6 hidden w-[3px] origin-top rounded-full bg-green transition-[height] duration-700 ease-out lg:block"
              style={{ height: `calc((100% - 70vh + 10rem) * ${active / (STEPS.length - 1)})` }}
            />

            {STEPS.map((step, i) => (
              <li
                key={step.title}
                ref={(el) => {
                  stepRefs.current[i] = el
                }}
                data-step={i}
                className="relative py-10 lg:flex lg:min-h-[70vh] lg:items-center lg:py-0"
              >
                <div className={`relative transition-opacity duration-500 lg:pl-20 ${active === i ? 'lg:opacity-100' : 'lg:opacity-35'}`}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    className="flex items-center gap-4 text-left lg:block"
                    aria-current={active === i ? 'step' : undefined}
                  >
                    <span
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-lg font-semibold transition-transform duration-500 lg:absolute lg:top-[-0.35rem] lg:left-0 ${step.dot} ${
                        active === i ? 'lg:scale-110' : ''
                      }`}
                    >
                      {i + 1}
                    </span>
                    <h3 className="text-[clamp(1.6rem,2.8vw,2.25rem)] leading-[1.1] font-semibold tracking-[-0.035em]">
                      {step.title}
                    </h3>
                  </button>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-fg/65">{step.text}</p>

                  {/* Sur téléphone, l'écran suit directement son étape. */}
                  <div className={`mt-8 overflow-hidden rounded-[2rem] px-6 pt-8 lg:hidden ${step.panel}`}>
                    <Phone screen={step.screen} className="mx-auto -mb-24 w-[15rem]" />
                  </div>
                </div>
              </li>
            ))}
          </ol>

          {/* Sur grand écran, un seul téléphone reste en place pendant qu'on
              fait défiler les étapes, et change d'écran à chacune. */}
          <div className="hidden lg:block">
            <div className="sticky top-20 flex h-[calc(100vh-6rem)] items-center">
              <div
                className={`relative flex h-[min(42rem,calc(100vh-8rem))] w-full items-center justify-center overflow-hidden rounded-[2.5rem] transition-colors duration-700 ${STEPS[active].panel}`}
              >
                <Phone screens={SCREEN_LIST} active={active} className="-mt-6 w-[min(16.5rem,46%)]" />

                <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-bg/80 px-3 py-2 backdrop-blur">
                  {STEPS.map((step, i) => (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Étape ${i + 1} : ${step.title}`}
                      className={`h-2 rounded-full transition-all duration-500 ${active === i ? 'w-7 bg-green' : 'w-2 bg-fg/25 hover:bg-fg/50'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
