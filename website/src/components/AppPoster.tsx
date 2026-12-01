import { useRef, type PointerEvent } from 'react'
import poster from '../assets/images/yoonbi-affiche.webp'
import Button from './Button'
import Reveal from './Reveal'
import Words from './Words'

const AVAILABILITY = [
  { device: 'iPhone', status: 'Bientôt sur l’App Store', now: false },
  { device: 'Android', status: 'Bientôt sur Google Play', now: false },
  { device: 'Navigateur', status: 'Disponible maintenant', now: true },
]

// L'affiche officielle de Yoonbi, seule, qui suit légèrement la souris
// (rien ne bouge au doigt).
export default function AppPoster() {
  const card = useRef<HTMLDivElement>(null)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !card.current) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    card.current.style.transform = `perspective(1400px) rotateY(${x * 9}deg) rotateX(${-y * 7}deg) translate3d(${x * 12}px, ${y * 12}px, 0)`
  }
  const onLeave = () => {
    if (card.current) card.current.style.transform = ''
  }

  return (
    <section aria-labelledby="affiche-titre">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
        <div
          className="relative overflow-hidden rounded-[3rem] bg-black text-white dark:ring-1 dark:ring-white/10"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(55%_65%_at_75%_50%,rgba(25,182,83,0.32),transparent_70%)]"
          />

          <div className="relative grid items-center gap-14 p-8 sm:p-12 lg:grid-cols-12 lg:gap-8 lg:p-20">
            <div className="lg:col-span-6">
              <Words
                id="affiche-titre"
                parts={[{ text: 'Bientôt dans votre' }, { text: 'poche.', className: 'text-green' }]}
                className="text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
              />
              <Reveal>
                <p className="mt-7 max-w-md text-lg leading-relaxed text-white/65">
                  L'application mobile Yoonbi arrive bientôt sur les stores. En attendant, elle fonctionne déjà dans
                  votre navigateur, sans rien installer.
                </p>

                <dl className="mt-10 max-w-md border-t border-white/12">
                  {AVAILABILITY.map((a) => (
                    <div key={a.device} className="flex items-baseline justify-between gap-6 border-b border-white/12 py-4">
                      <dt className="font-display text-lg font-semibold tracking-[-0.02em]">{a.device}</dt>
                      <dd className={a.now ? 'font-medium text-green' : 'text-white/50'}>{a.status}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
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

            <Reveal delay={150} className="lg:col-span-6">
              <div className="relative mx-auto w-[78%] max-w-[24rem]">
                <div
                  ref={card}
                  className="relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                >
                  <img
                    src={poster}
                    alt="Affiche Yoonbi : « Trouvez votre chemin, gagnez du temps ! », une main tient un iPhone affichant la carte des arrêts de Dakar, avec la mention « Bientôt disponible »"
                    width={906}
                    height={1737}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full -rotate-[3deg] drop-shadow-[0_50px_60px_rgba(0,0,0,0.6)]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
