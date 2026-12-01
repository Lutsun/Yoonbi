import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { SCREENS, type Screen } from '../config/screens'
import { useIsDark } from '../hooks/useTheme'
import Phone, { type PhoneTheme } from './Phone'
import Reveal from './Reveal'
import Words from './Words'

type Tab = {
  id: string
  label: string
  title: string
  text: string
  points: string[]
  screen: Screen
  /** Couleur reprise des réseaux de l'app : trait de l'onglet et fond du panneau. */
  bar: string
  panel: string
}

const TABS: Tab[] = [
  {
    id: 'reseau',
    label: 'Le réseau',
    title: 'Tout Dakar sur une seule carte.',
    text: 'Les arrêts des quatre réseaux réunis : le BRT en turquoise, Dakar Dem Dikk en bleu, Tata AFTU en orange et les gares du TER, jusqu’à l’AIBD.',
    points: ['122 arrêts et gares sur la carte', 'Chaque réseau dans sa couleur', 'Un arrêt touché affiche ses lignes'],
    screen: SCREENS.network,
    bar: 'bg-fg',
    panel: 'bg-[#e6ebf5] dark:bg-[#121a2b]',
  },
  {
    id: 'carte',
    label: 'Autour de vous',
    title: 'Les arrêts autour de vous.',
    text: "La carte s'ouvre sur votre position, avec les arrêts de bus, les stations du BRT et les gares du TER, chacun dans la couleur de son réseau.",
    points: [
      'Les arrêts proches et les lignes qui s’y arrêtent',
      'Les lieux utiles : hôpitaux, mairies, monuments',
      'Un retour sur votre position en un geste',
    ],
    screen: SCREENS.home,
    bar: 'bg-green',
    panel: 'bg-[#e8f8ee] dark:bg-[#11261a]',
  },
  {
    id: 'lignes',
    label: 'Les lignes',
    title: 'Les 32 lignes, réseau par réseau.',
    text: 'Toutes les lignes du BRT, de Dakar Dem Dikk, de Tata AFTU et du TER, filtrées par réseau, avec vos lignes favorites.',
    points: ['Une recherche par ligne ou par quartier', 'Le tarif de chaque ligne en FCFA', 'Vos lignes favorites en un geste'],
    screen: SCREENS.lines,
    bar: 'bg-brt',
    panel: 'bg-[#e3f6f4] dark:bg-[#0d2624]',
  },
  {
    id: 'fiche',
    label: 'Une ligne',
    title: 'Horaires, fréquence et arrêts.',
    text: 'Chaque ligne a sa fiche : les heures de service, la fréquence de passage et tous ses arrêts dans l’ordre. Une erreur ? Signalez-la depuis la fiche.',
    points: ['Les 24 arrêts du B1, de Guédiawaye à Petersen', 'Un bus toutes les 6 minutes en semaine', 'Un problème signalé depuis la fiche'],
    screen: SCREENS.line,
    bar: 'bg-ddd',
    panel: 'bg-[#e9effd] dark:bg-[#131c35]',
  },
  {
    id: 'guidage',
    label: 'Le guidage',
    title: 'Guidé jusqu’à votre arrêt.',
    text: 'Le trajet se dessine sur la carte, la partie parcourue passe en gris, et le bandeau vous dit quoi faire à chaque instant.',
    points: [
      'Les arrêts restants, mis à jour en direct',
      'Un nouvel itinéraire si vous changez de route',
      'L’écran reste allumé pendant le guidage',
    ],
    screen: SCREENS.nav,
    bar: 'bg-ter',
    panel: 'bg-[#f1ebfe] dark:bg-[#1d1534]',
  },
]

const DURATION = 6500
const SCREEN_LIST = TABS.map((t) => t.screen)

export default function FeatureExplorer() {
  const [active, setActive] = useState(0)
  // Les onglets avancent seuls jusqu'à ce que le visiteur choisisse lui-même.
  const [auto, setAuto] = useState(true)
  const [phoneTheme, setPhoneTheme] = useState<PhoneTheme>('auto')
  const siteIsDark = useIsDark()
  const section = useRef<HTMLElement>(null)
  const progress = useRef<HTMLSpanElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [pill, setPill] = useState({ left: 0, width: 0 })
  const paused = useRef(false)
  const visible = useRef(false)

  // Le fond de l'onglet actif glisse d'un onglet à l'autre.
  useLayoutEffect(() => {
    const measure = () => {
      const el = tabRefs.current[active]
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])

  useEffect(() => {
    const el = section.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => (visible.current = entry.isIntersecting), { threshold: 0.35 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (progress.current) progress.current.style.transform = 'scaleX(0)'
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let elapsed = 0
    let last = performance.now()
    let frame = 0
    const tick = (now: number) => {
      if (!paused.current && visible.current) elapsed += now - last
      last = now
      const p = Math.min(1, elapsed / DURATION)
      if (progress.current) progress.current.style.transform = `scaleX(${p})`
      if (p >= 1) {
        setActive((a) => (a + 1) % TABS.length)
        return
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, auto])

  const choose = (i: number) => {
    setAuto(false)
    setActive(i)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (active + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length
    choose(next)
    tabRefs.current[next]?.focus()
  }

  const tab = TABS[active]
  const shownTheme = phoneTheme === 'auto' ? (siteIsDark ? 'dark' : 'light') : phoneTheme
  const hasThemes = tab.screen.light !== tab.screen.dark

  return (
    <section
      id="fonctionnalites"
      ref={section}
      aria-labelledby="fonctionnalites-titre"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Words
            id="fonctionnalites-titre"
            parts={[{ text: 'Explorez' }, { text: "l'application.", className: 'text-green' }]}
            className="text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.045em] lg:col-span-7"
          />
          <Reveal className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-fg/60">
              De vraies captures de Yoonbi, en thème clair comme en thème sombre. Choisissez un écran, ou laissez-les
              défiler.
            </p>
          </Reveal>
        </div>

        {/* Onglets texte, avec un fond qui glisse sous l'onglet actif. */}
        <div
          role="tablist"
          aria-label="Écrans de l'application"
          onKeyDown={onKeyDown}
          className="relative mt-14 flex max-w-full gap-1 overflow-x-auto border-b border-fg/10 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <span
            aria-hidden
            className="absolute top-0 h-11 rounded-full bg-fg transition-[left,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ left: pill.left, width: pill.width }}
          />
          {TABS.map((t, i) => {
            const selected = i === active
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                id={`onglet-${t.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="panneau-fonctionnalite"
                tabIndex={selected ? 0 : -1}
                onClick={() => choose(i)}
                className={`relative h-11 shrink-0 rounded-full px-5 text-[0.9375rem] font-medium transition-colors duration-300 ${
                  selected ? 'text-bg' : 'text-fg/55 hover:text-fg'
                }`}
              >
                {t.label}
              </button>
            )
          })}
        </div>

        <div
          id="panneau-fonctionnalite"
          role="tabpanel"
          aria-labelledby={`onglet-${tab.id}`}
          className="mt-12 grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* La clé relance l'apparition du texte à chaque changement d'onglet. */}
          <div key={tab.id} className="lg:col-span-5">
            <span aria-hidden className={`block h-1.5 w-14 rounded-full ${tab.bar} animate-[rise_0.6s_cubic-bezier(0.22,1,0.36,1)_both]`} />
            <h3 className="mt-8 animate-[rise_0.7s_cubic-bezier(0.22,1,0.36,1)_both] text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.1] font-semibold tracking-[-0.035em]">
              {tab.title}
            </h3>
            <p className="mt-6 max-w-md animate-[rise_0.7s_cubic-bezier(0.22,1,0.36,1)_0.06s_both] text-lg leading-relaxed text-fg/60">
              {tab.text}
            </p>
            <ul className="mt-9 max-w-md border-t border-fg/10">
              {tab.points.map((p, i) => (
                <li
                  key={p}
                  className="flex animate-[rise_0.7s_cubic-bezier(0.22,1,0.36,1)_both] items-baseline gap-4 border-b border-fg/10 py-4 text-fg/85"
                  style={{ animationDelay: `${0.12 + i * 0.06}s` }}
                >
                  <span className="font-display text-sm font-semibold text-fg/35">0{i + 1}</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="order-first lg:order-none lg:col-span-7">
            <div
              className={`relative flex justify-center overflow-hidden rounded-[3rem] px-6 pt-20 pb-12 transition-colors duration-700 ${tab.panel}`}
            >
              {/* Aperçu de l'app en clair ou en sombre, sans changer le site.
                  Masqué pour une capture qui n'existe qu'en sombre. */}
              {hasThemes && (
                <div className="absolute top-5 right-5 z-10 flex rounded-full bg-bg/80 p-1 text-sm font-medium backdrop-blur">
                  {(['light', 'dark'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setAuto(false)
                        setPhoneTheme(t)
                      }}
                      aria-pressed={shownTheme === t}
                      className={`rounded-full px-3.5 py-1.5 transition-colors ${
                        shownTheme === t ? 'bg-fg text-bg' : 'text-fg/55 hover:text-fg'
                      }`}
                    >
                      {t === 'light' ? 'Clair' : 'Sombre'}
                    </button>
                  ))}
                </div>
              )}

              <Phone
                screens={SCREEN_LIST}
                active={active}
                theme={phoneTheme}
                mode="slide"
                className="w-[min(17.5rem,72vw,calc((100vh_-_12rem)/2.11))]"
              />

              {/* Temps restant avant l'écran suivant. */}
              {auto && (
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-fg/[0.06]">
                  <span
                    ref={progress}
                    className={`block h-full origin-left ${tab.bar}`}
                    style={{ transform: 'scaleX(0)' }}
                  />
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
