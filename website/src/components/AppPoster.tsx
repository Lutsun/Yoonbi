import { Globe, Smartphone, TabletSmartphone } from 'lucide-react'
import { useRef, type PointerEvent } from 'react'
import poster from '../assets/images/yoonbi-affiche.webp'
import Button from './Button'
import Reveal from './Reveal'

const STORES = [
  { icon: Smartphone, label: 'iPhone', status: 'Bientôt sur l’App Store' },
  { icon: TabletSmartphone, label: 'Android', status: 'Bientôt sur Google Play' },
]

// L'affiche officielle de Yoonbi, seule, qui s'incline légèrement sous la
// souris (rien ne bouge au doigt).
export default function AppPoster() {
  const scene = useRef<HTMLDivElement>(null)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !scene.current) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    scene.current.style.transform = `perspective(1400px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`
  }
  const onLeave = () => {
    if (scene.current) scene.current.style.transform = ''
  }

  return (
    <section aria-labelledby="affiche-titre">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div
          className="relative overflow-hidden rounded-[3rem] bg-black text-white dark:ring-1 dark:ring-white/10"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          {/* Halos verts et trame de points, très discrets. */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(60%_70%_at_78%_45%,rgba(25,182,83,0.35),transparent_70%),radial-gradient(40%_40%_at_10%_100%,rgba(25,182,83,0.18),transparent_70%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_right,black,transparent_70%)]"
          />

          <div className="relative grid items-center gap-14 p-8 sm:p-12 lg:grid-cols-12 lg:gap-6 lg:p-16">
            <Reveal className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-white/85">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
                </span>
                Bientôt disponible
              </span>

              <h2
                id="affiche-titre"
                className="mt-6 text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] font-semibold tracking-[-0.045em]"
              >
                Bientôt dans votre <span className="text-green">poche.</span>
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
                L'application mobile Yoonbi arrive bientôt sur les stores. En attendant, elle fonctionne déjà dans votre
                navigateur, sur téléphone comme sur ordinateur, sans rien installer.
              </p>

              <ul className="mt-9 grid gap-3 sm:grid-cols-2">
                {STORES.map(({ icon: Icon, label, status }) => (
                  <li key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10">
                      <Icon size={20} strokeWidth={1.9} aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold">{label}</span>
                      <span className="block text-sm text-white/55">{status}</span>
                    </span>
                  </li>
                ))}
                <li className="flex items-center gap-3 rounded-2xl border border-green/40 bg-green/10 p-4 sm:col-span-2">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green text-black">
                    <Globe size={20} strokeWidth={1.9} aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold">Navigateur</span>
                    <span className="block text-sm text-white/70">Disponible dès maintenant, sur tous les appareils</span>
                  </span>
                </li>
              </ul>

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

            {/* L'affiche, seule, avec un halo vert derrière elle. */}
            <Reveal delay={150} className="lg:col-span-6">
              <div className="relative mx-auto w-[78%] max-w-[24rem]">
                <div
                  aria-hidden
                  className="absolute top-1/2 left-1/2 h-[75%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green/40 blur-[80px]"
                />
                <div ref={scene} className="relative transition-transform duration-300 ease-out">
                  <img
                    src={poster}
                    alt="Affiche Yoonbi : « Trouvez votre chemin, gagnez du temps ! », une main tient un iPhone affichant la carte des arrêts de Dakar, avec la mention « Bientôt disponible »"
                    width={906}
                    height={1737}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full -rotate-[3deg] drop-shadow-[0_40px_50px_rgba(0,0,0,0.55)]"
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
