import { useEffect, useRef } from 'react'
import photo900 from '../assets/images/yoonbi-brt-900.webp'
import photo from '../assets/images/yoonbi-brt.webp'
import Button from './Button'
import Words from './Words'

// Badges de ligne tels que l'app les affiche (même forme, mêmes couleurs).
const LINES = [
  { code: 'B1', cls: 'bg-brt text-white' },
  { code: '121', cls: 'bg-ddd text-white' },
  { code: '3', cls: 'bg-aftu text-black' },
  { code: 'TER', cls: 'bg-ter text-white' },
]

// Le haut de page : un grand cadre noir, la photo à droite qui se fond dans le
// noir, le texte à gauche. La photo s'ouvre en léger zoom arrière, puis glisse
// plus lentement que la page au défilement.
export default function Hero() {
  const media = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const y = Math.min(window.scrollY, 900)
      media.current?.style.setProperty('translate', `0 ${(y * 0.12).toFixed(1)}px`)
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
    <section id="accueil" className="px-3 pt-2 sm:px-5">
      <div className="relative isolate mx-auto flex max-w-[96rem] flex-col overflow-hidden rounded-[2rem] bg-black text-white sm:rounded-[2.75rem] lg:min-h-[min(54rem,calc(100svh-5.5rem))] lg:flex-row">
        {/* La photo : en haut sur téléphone, à droite sur grand écran. */}
        <div className="relative h-[24rem] overflow-hidden sm:h-[32rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[68%]">
          <div
            ref={media}
            className="absolute inset-x-0 -top-[18%] bottom-0 will-change-transform lg:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.35)_14%,black_42%)]"
          >
            <img
              src={photo}
              srcSet={`${photo900} 900w, ${photo} 1536w`}
              sizes="(min-width: 1024px) 68vw, 100vw"
              alt="Une jeune femme montre l'application Yoonbi sur son téléphone, devant un bus du BRT à Dakar"
              width={1536}
              height={1024}
              fetchPriority="high"
              className="h-full w-full animate-[heroZoom_2.4s_cubic-bezier(0.22,1,0.36,1)_both] object-cover object-[62%_30%] lg:object-[58%_center]"
            />
          </div>
          {/* Fondus vers le noir : vers le bas sur téléphone, vers la gauche
              sur grand écran, et un voile en bas pour la carte. */}
          <div aria-hidden className="absolute inset-x-0 top-0 -bottom-px bg-gradient-to-t from-black via-black/10 to-transparent lg:hidden" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-1/3 bg-gradient-to-t from-black/60 to-transparent lg:block" />

          {/* Une carte de trajet réelle, en verre dépoli, posée sur la photo. */}
          <div className="absolute right-6 bottom-6 hidden w-[17rem] animate-[rise_0.9s_cubic-bezier(0.22,1,0.36,1)_1.2s_both] rounded-2xl border border-white/15 bg-black/35 p-4 backdrop-blur-xl sm:block lg:right-8 lg:bottom-8">
            <div className="flex items-center justify-between text-xs text-white/60">
              <span>Itinéraire recommandé</span>
              <span className="rounded-md bg-brt px-1.5 py-0.5 font-semibold text-white">B1</span>
            </div>
            <p className="mt-3 font-display text-lg leading-snug font-semibold tracking-[-0.02em]">
              Liberté 6 → Place de la Nation
            </p>
            <div className="mt-3 flex gap-5 text-sm text-white/75">
              <span>
                <strong className="font-semibold text-white">25</strong> min
              </span>
              <span>
                <strong className="font-semibold text-white">400</strong> FCFA
              </span>
              <span>direct</span>
            </div>
          </div>
        </div>

        {/* Lueur verte derrière le texte. */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-green/25 blur-[140px]"
        />

        <div className="relative z-10 flex flex-col justify-center px-6 pt-2 pb-10 sm:px-12 sm:pb-14 lg:w-[46%] lg:py-20 lg:pr-0 lg:pl-16 xl:pl-20">
          <a
            href="#fonctionnalites"
            className="inline-flex w-fit animate-[rise_0.8s_cubic-bezier(0.22,1,0.36,1)_0.1s_both] items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pr-4 pl-1.5 text-sm text-white/75 backdrop-blur transition-colors hover:border-white/35"
          >
            <span className="rounded-full bg-ter px-2.5 py-0.5 text-xs font-semibold text-white">Nouveau</span>
            Le TER est arrivé dans Yoonbi
          </a>

          <Words
            as="h1"
            immediate
            offset={3}
            parts={[{ text: 'Le Sénégal se déplace' }, { text: 'autrement.', className: 'text-green' }]}
            className="mt-7 text-[clamp(2.5rem,4.4vw,4.1rem)] leading-[1.02] font-semibold tracking-[-0.05em]"
          />
          <p className="mt-6 max-w-[28rem] animate-[rise_0.9s_cubic-bezier(0.22,1,0.36,1)_0.5s_both] text-lg leading-relaxed text-white/65">
            Les arrêts autour de vous, le meilleur trajet avec son prix, et le guidage jusqu'à destination dans les
            transports en commun de Dakar.
          </p>
          <div className="mt-9 flex animate-[rise_0.9s_cubic-bezier(0.22,1,0.36,1)_0.6s_both] flex-col gap-3 sm:flex-row">
            <Button>Essayer Yoonbi</Button>
            <a
              href="#comment-ca-marche"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:border-white/60"
            >
              Voir comment ça marche
            </a>
          </div>

          <div className="mt-12 flex animate-[rise_0.9s_cubic-bezier(0.22,1,0.36,1)_0.75s_both] items-center gap-4 border-t border-white/10 pt-7">
            <div className="flex gap-1">
              {LINES.map((l) => (
                <span key={l.code} className={`grid h-7 min-w-7 place-items-center rounded-md px-1.5 text-xs font-semibold ${l.cls}`}>
                  {l.code}
                </span>
              ))}
            </div>
            <p className="text-sm leading-snug text-white/55">
              <span className="font-semibold text-white">32 lignes</span> et 122 arrêts
              <br />
              BRT, Dakar Dem Dikk, Tata AFTU et TER
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
