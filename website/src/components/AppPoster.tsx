import { useRef, type PointerEvent } from 'react'
import poster from '../assets/images/yoonbi-affiche.webp'
import Button from './Button'
import Reveal from './Reveal'

// L'affiche officielle de Yoonbi, qui s'incline légèrement sous la souris
// (rien ne bouge au doigt).
export default function AppPoster() {
  const card = useRef<HTMLDivElement>(null)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !card.current) return
    const r = card.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    card.current.style.transform = `perspective(1200px) rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`
  }
  const onLeave = () => {
    if (card.current) card.current.style.transform = ''
  }

  return (
    <section className="overflow-hidden" aria-labelledby="affiche-titre">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid items-center gap-14 rounded-[2.5rem] bg-black p-8 text-white sm:p-12 lg:grid-cols-12 lg:p-16 dark:border dark:border-white/10">
          <Reveal className="lg:col-span-6">
            <h2 id="affiche-titre" className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.04em]">
              Bientôt dans votre <span className="text-green">poche.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
              L'application mobile Yoonbi arrive bientôt sur les stores. Vous n'avez pas besoin de l'attendre : elle
              fonctionne déjà dans votre navigateur, sur téléphone comme sur ordinateur, sans rien installer.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button>Essayer Yoonbi</Button>
              <a
                href="#decouvrir"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:border-white/60"
              >
                Scanner le QR code
              </a>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-6">
            <div
              ref={card}
              onPointerMove={onMove}
              onPointerLeave={onLeave}
              className="mx-auto w-[78%] max-w-[22rem] rotate-[3deg] transition-transform duration-300 ease-out"
            >
              <img
                src={poster}
                alt="Affiche Yoonbi : « Trouvez votre chemin, gagnez du temps ! », une main tient un iPhone affichant la carte des arrêts de Dakar, avec la mention « Bientôt disponible »"
                width={906}
                height={1737}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full drop-shadow-[0_24px_30px_rgba(25,182,83,0.22)]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
