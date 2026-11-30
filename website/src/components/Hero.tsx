import { motion } from 'framer-motion'
import { BusFront, Clock3, MapPin, TrainFront, Wallet } from 'lucide-react'
import model640 from '../assets/images/mannequin-640.webp'
import model from '../assets/images/mannequin.webp'
import { NETWORK_FACTS } from '../config/network'
import Button from './Button'
import RouteLine from './RouteLine'

const ease = [0.22, 1, 0.36, 1] as const

// Cartes flottantes : valeurs réelles affichées par l'app pour le trajet
// Liberté 6 → Place de la Nation (voir les captures du site).
function FloatCard({
  children,
  className,
  delay,
  drift = 8,
}: {
  children: React.ReactNode
  className: string
  delay: number
  drift?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.8, ease }}
      className={`absolute z-20 ${className}`}
    >
      <motion.div
        animate={{ y: [0, -drift, 0] }}
        transition={{ duration: 5 + drift / 3, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.6 }}
        className="rounded-2xl bg-white p-3.5 text-ink shadow-[0_30px_60px_-24px_rgba(0,0,0,0.55)] ring-1 ring-black/5"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden pt-28 pb-14 sm:pt-36 lg:pb-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        <div className="relative z-10 lg:col-span-6">
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className="display text-[clamp(2.9rem,9vw,5.6rem)]"
          >
            Le Sénégal se déplace{' '}
            <span
              aria-hidden
              className="relative top-[-0.08em] mx-[0.04em] inline-flex h-[0.78em] items-center gap-[0.12em] rounded-full bg-brand px-[0.22em] align-middle text-ink"
            >
              <BusFront className="h-[0.46em] w-[0.46em]" strokeWidth={2.6} />
              <TrainFront className="h-[0.46em] w-[0.46em]" strokeWidth={2.6} />
            </span>{' '}
            autrement.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.8, ease }}
            className="lede mt-7 max-w-[33rem] sm:text-[1.1875rem]"
          >
            Découvrez une nouvelle façon de vous déplacer. YOONBI vous accompagne dans vos trajets en transport en
            commun et vous aide à trouver le meilleur chemin vers votre destination.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.8, ease }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Button size="lg">Essayer YOONBI</Button>
            <Button size="lg" variant="ghost" href="#decouvrir">
              Découvrir l'application
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="mt-12 grid max-w-[30rem] grid-cols-3 divide-x divide-fg/10 border-t border-fg/10 pt-6"
          >
            {NETWORK_FACTS.map((f) => (
              <div key={f.label} className="px-4 first:pl-0">
                <dt className="sr-only">{f.label}</dt>
                <dd className="text-[1.75rem] leading-none font-extrabold tracking-[-0.04em] sm:text-[2rem]">{f.value}</dd>
                <dd aria-hidden className="mt-1.5 text-[0.8125rem] leading-snug font-semibold text-ink-faint">
                  {f.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* La scène : un panneau noir, la ligne BRT B1 en vert, et le mannequin
            qui en dépasse par le haut. */}
        <div className="relative lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 1, ease }}
            className="relative mx-auto mt-14 aspect-[5/5.4] w-full max-w-[34rem] sm:mt-20 lg:mt-10"
          >
            <div className="absolute inset-0 overflow-hidden rounded-[2.75rem] bg-[#111111] ring-1 ring-white/5 dark:bg-[#161d19] dark:ring-white/10">
              <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(70%_60%_at_60%_30%,rgba(25,182,83,0.42),transparent_70%)]"
              />
              <RouteLine
                stopFill="#111111"
                stopStroke="#19B653"
                className="absolute -top-[6%] -right-[22%] h-[118%] w-auto opacity-70"
              />
            </div>

            <motion.img
              src={model}
              srcSet={`${model640} 640w, ${model} 1024w`}
              sizes="(min-width: 1024px) 560px, 92vw"
              alt="Une jeune femme en t-shirt vert montre l'application YOONBI ouverte sur son téléphone, avec la carte des arrêts de Dakar"
              width={1024}
              height={1536}
              fetchPriority="high"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1.1, ease }}
              className="absolute bottom-0 left-[2%] z-10 w-[96%] max-w-none rounded-b-[2.75rem]"
            />

            <FloatCard delay={1} className="top-[24%] -left-[4%] w-[12.5rem] sm:-left-[10%] sm:w-[13.5rem]">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#e9f7ee] text-[#0d7a37]">
                  <MapPin size={18} strokeWidth={2.4} />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.6875rem] font-semibold text-[#737c77]">Arrêt le plus proche</p>
                  <p className="truncate text-sm font-extrabold">Liberté 6, à 192 m</p>
                </div>
              </div>
              <div className="mt-2.5 flex gap-1.5">
                <span className="rounded-md bg-[#00A99D] px-1.5 py-0.5 text-[0.6875rem] font-bold text-white">B1</span>
                <span className="rounded-md bg-[#1D4ED8] px-1.5 py-0.5 text-[0.6875rem] font-bold text-white">121</span>
                <span className="rounded-md bg-[#1D4ED8] px-1.5 py-0.5 text-[0.6875rem] font-bold text-white">319</span>
              </div>
            </FloatCard>

            <FloatCard delay={1.2} drift={10} className="top-[58%] -right-[3%] hidden w-[14rem] sm:block sm:-right-[8%]">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#00A99D] text-sm font-extrabold text-white">
                  B1
                </span>
                <div className="min-w-0">
                  <p className="text-sm leading-snug font-extrabold">Place de la Nation</p>
                  <p className="text-[0.75rem] font-semibold text-[#737c77]">Encore 4 arrêts</p>
                </div>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e2e8e4]">
                <motion.div
                  initial={{ width: '8%' }}
                  animate={{ width: '42%' }}
                  transition={{ delay: 1.8, duration: 1.6, ease }}
                  className="h-full rounded-full bg-[#00A99D]"
                />
              </div>
            </FloatCard>

            <FloatCard delay={1.4} drift={6} className="bottom-[7%] -left-[2%] sm:-left-[7%]">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Clock3 size={17} className="text-[#0d7a37]" strokeWidth={2.4} />
                  <span className="text-[0.9375rem] font-extrabold">25 min</span>
                </div>
                <span aria-hidden className="h-5 w-px bg-[#e2e8e4]" />
                <div className="flex items-center gap-2">
                  <Wallet size={17} className="text-[#0d7a37]" strokeWidth={2.4} />
                  <span className="text-[0.9375rem] font-extrabold">400 FCFA</span>
                </div>
              </div>
            </FloatCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
