import { Check, List, Map as MapIcon, MapPinned, Moon, Navigation, Sun, TramFront } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { SCREENS, type Screen } from '../config/screens'
import Phone, { type PhoneTheme } from './Phone'
import { useIsDark } from '../hooks/useTheme'
import Reveal from './Reveal'

type Tab = {
  id: string
  label: string
  icon: LucideIcon
  title: string
  text: string
  points: string[]
  screen: Screen
  /** Couleurs reprises des réseaux de l'app. */
  tab: string
  accent: string
  panel: string
}

const TABS: Tab[] = [
  {
    id: 'reseau',
    label: 'Le réseau',
    icon: MapIcon,
    title: 'Tout Dakar sur une seule carte.',
    text: 'Les arrêts des quatre réseaux réunis : le BRT en turquoise, Dakar Dem Dikk en bleu, Tata AFTU en orange et les gares du TER, de Dakar à l’AIBD.',
    points: [
      '122 arrêts et gares sur la carte',
      'Chaque réseau dans sa couleur',
      'Un arrêt touché affiche ses lignes',
    ],
    screen: SCREENS.network,
    tab: 'bg-fg text-bg',
    accent: 'bg-fg/10 text-fg',
    panel: 'bg-[#e6ebf5] dark:bg-[#121a2b]',
  },
  {
    id: 'carte',
    label: 'La carte',
    icon: MapPinned,
    title: 'Les arrêts autour de vous.',
    text: "La carte s'ouvre sur votre position, avec les arrêts de bus, les stations du BRT et les gares du TER, chacun dans la couleur de son réseau.",
    points: [
      'Les arrêts proches et les lignes qui s’y arrêtent',
      'Les lieux utiles : hôpitaux, mairies, monuments',
      'Un bouton pour revenir sur votre position',
    ],
    screen: SCREENS.home,
    tab: 'bg-green text-black',
    accent: 'bg-green/15 text-green-deep',
    panel: 'bg-[#e8f8ee] dark:bg-[#11261a]',
  },
  {
    id: 'lignes',
    label: 'Les lignes',
    icon: List,
    title: 'Les 32 lignes, réseau par réseau.',
    text: 'Retrouvez toutes les lignes du BRT, de Dakar Dem Dikk, de Tata AFTU et du TER, filtrez par réseau et gardez vos lignes favorites.',
    points: [
      'Une recherche par ligne ou par quartier',
      'Le tarif de chaque ligne en FCFA',
      'Vos lignes favorites en un geste',
    ],
    screen: SCREENS.lines,
    tab: 'bg-brt text-white',
    accent: 'bg-brt/15 text-brt',
    panel: 'bg-[#e3f6f4] dark:bg-[#0d2624]',
  },
  {
    id: 'fiche',
    label: 'Une ligne',
    icon: TramFront,
    title: 'Horaires, fréquence et arrêts.',
    text: 'Chaque ligne a sa fiche : les heures de service, la fréquence de passage et tous ses arrêts dans l’ordre. Une erreur ? Signalez-la depuis la fiche.',
    points: [
      'Les 24 arrêts du B1, de Guédiawaye à Petersen',
      'Un bus toutes les 6 minutes en semaine',
      'Un signalement en deux gestes',
    ],
    screen: SCREENS.line,
    tab: 'bg-ddd text-white',
    accent: 'bg-ddd/12 text-ddd dark:text-[#7c9cf5]',
    panel: 'bg-[#e9effd] dark:bg-[#131c35]',
  },
  {
    id: 'guidage',
    label: 'Le guidage',
    icon: Navigation,
    title: 'Guidé jusqu’à votre arrêt.',
    text: 'Le trajet se dessine sur la carte, la partie parcourue passe en gris, et le bandeau vous dit quoi faire à chaque instant.',
    points: [
      'Les arrêts restants, mis à jour en direct',
      'Un nouvel itinéraire si vous changez de route',
      'L’écran reste allumé pendant le guidage',
    ],
    screen: SCREENS.nav,
    tab: 'bg-ter text-white',
    accent: 'bg-ter/12 text-ter dark:text-[#a78bfa]',
    panel: 'bg-[#f1ebfe] dark:bg-[#1d1534]',
  },
]

const DURATION = 6000
const SCREEN_LIST = TABS.map((t) => t.screen)

export default function FeatureExplorer() {
  const [active, setActive] = useState(0)
  // L'onglet change tout seul jusqu'à ce que le visiteur choisisse lui-même.
  const [auto, setAuto] = useState(true)
  const [phoneTheme, setPhoneTheme] = useState<PhoneTheme>('auto')
  const siteIsDark = useIsDark()
  const section = useRef<HTMLElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const paused = useRef(false)
  const visible = useRef(false)

  useEffect(() => {
    const el = section.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => (visible.current = entry.isIntersecting), { threshold: 0.35 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let elapsed = 0
    let last = performance.now()
    let frame = 0
    const tick = (now: number) => {
      if (!paused.current && visible.current) elapsed += now - last
      last = now
      const p = Math.min(1, elapsed / DURATION)
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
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
    document.getElementById(`onglet-${TABS[next].id}`)?.focus()
  }

  const tab = TABS[active]
  const Icon = tab.icon
  const shownTheme = phoneTheme === 'auto' ? (siteIsDark ? 'dark' : 'light') : phoneTheme

  return (
    <section
      id="fonctionnalites"
      ref={section}
      className="bg-fg/[0.03]"
      aria-labelledby="fonctionnalites-titre"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2
            id="fonctionnalites-titre"
            className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
          >
            Explorez <span className="text-green">l'application.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-fg/65">
            Choisissez un écran : ce sont de vraies captures de Yoonbi, en thème clair comme en thème sombre.
          </p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Écrans de l'application"
          onKeyDown={onKeyDown}
          className="mx-auto mt-12 flex max-w-full gap-2 overflow-x-auto pb-2 [scrollbar-width:none] sm:justify-center [&::-webkit-scrollbar]:hidden"
        >
          {TABS.map((t, i) => {
            const TabIcon = t.icon
            const selected = i === active
            return (
              <button
                key={t.id}
                id={`onglet-${t.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="panneau-fonctionnalite"
                tabIndex={selected ? 0 : -1}
                onClick={() => choose(i)}
                className={`relative flex h-12 shrink-0 items-center gap-2 overflow-hidden rounded-full px-5 text-[0.9375rem] font-semibold transition-colors ${
                  selected ? t.tab : 'bg-bg text-fg/70 ring-1 ring-fg/10 hover:text-fg'
                }`}
              >
                <TabIcon size={18} strokeWidth={2} aria-hidden />
                {t.label}
                {selected && auto && (
                  <span
                    ref={bar}
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-current opacity-40"
                    style={{ transform: 'scaleX(0)' }}
                  />
                )}
              </button>
            )
          })}
        </div>

        <div
          id="panneau-fonctionnalite"
          role="tabpanel"
          aria-labelledby={`onglet-${tab.id}`}
          className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
        >
          {/* La clé force un fondu du texte à chaque changement d'onglet. */}
          <div key={tab.id} className="animate-[rise_0.6s_cubic-bezier(0.22,1,0.36,1)_both] lg:col-span-5">
            <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tab.accent}`}>
              <Icon size={22} strokeWidth={2} aria-hidden />
            </span>
            <h3 className="mt-6 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.1] font-semibold tracking-[-0.035em]">
              {tab.title}
            </h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-fg/65">{tab.text}</p>
            <ul className="mt-8 space-y-3.5">
              {tab.points.map((p) => (
                <li key={p} className="flex gap-3 text-fg/80">
                  <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${tab.accent}`}>
                    <Check size={13} strokeWidth={3} aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="order-first lg:order-none lg:col-span-7">
            <div
              className={`relative flex justify-center overflow-hidden rounded-[2.5rem] px-6 pt-20 pb-10 transition-colors duration-700 sm:pt-20 sm:pb-12 ${tab.panel}`}
            >
              {/* Aperçu de l'app en clair ou en sombre, sans changer le site.
                  Masqué pour une capture qui n'existe qu'en sombre. */}
              {tab.screen.light !== tab.screen.dark && (
                <div className="absolute top-5 right-5 z-10 flex rounded-full bg-bg/85 p-1 text-sm font-semibold backdrop-blur">
                  {(['light', 'dark'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setAuto(false)
                        setPhoneTheme(t)
                      }}
                      aria-pressed={shownTheme === t}
                      className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors ${
                        shownTheme === t ? 'bg-fg text-bg' : 'text-fg/60 hover:text-fg'
                      }`}
                    >
                      {t === 'light' ? <Sun size={14} aria-hidden /> : <Moon size={14} aria-hidden />}
                      {t === 'light' ? 'Clair' : 'Sombre'}
                    </button>
                  ))}
                </div>
              )}

              {/* Capture entière : la largeur suit la hauteur de l'écran. */}
              <Phone
                screens={SCREEN_LIST}
                active={active}
                theme={phoneTheme}
                mode="slide"
                className="w-[min(17.5rem,72vw,calc((100vh_-_12rem)/2.11))]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
