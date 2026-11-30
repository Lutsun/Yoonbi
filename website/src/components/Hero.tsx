import { motion } from 'framer-motion'
import { Clock3, MapPin, Wallet } from 'lucide-react'
import homeShotDark from '../assets/screenshots/home-dark.webp'
import homeShot from '../assets/screenshots/home.webp'
import RouteLine from './RouteLine'
import Button from './Button'
import SmartphoneMockup from './SmartphoneMockup'

const ease = [0.22, 1, 0.36, 1] as const

// Les cartes flottantes reprennent des valeurs réelles affichées par l'app
// pour le trajet Liberté 6 → Place de la Nation (voir les captures).
function FloatingCard({
  children,
  className,
  delay,
}: {
  children: React.ReactNode
  className: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.7, ease }}
      className={`absolute z-20 rounded-2xl bg-card/95 p-3.5 shadow-[0_24px_48px_-20px_rgba(17,17,17,0.35),0_0_0_1px_var(--color-line)] backdrop-blur ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden pt-[6.5rem] pb-16 sm:pt-32 lg:pb-24">
      {/* La vraie ligne BRT B1, de Guédiawaye à Petersen, tracée derrière le téléphone. */}
      <RouteLine className="pointer-events-none absolute top-[60%] right-[-30%] h-[80%] w-auto opacity-90 sm:right-[-12%] lg:top-[4%] lg:right-[-4%] lg:h-[118%]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="display text-[clamp(2.9rem,9vw,5.75rem)]"
          >
            Le Sénégal se déplace autrement.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.8, ease }}
            className="lede mt-7 max-w-[34rem] sm:text-[1.1875rem]"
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

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-10 flex items-center gap-2.5 text-sm font-semibold text-ink-faint"
          >
            <span aria-hidden className="h-2 w-2 rounded-full bg-brand" />
            Move smarter. Travel easier.
          </motion.p>
        </div>

        <div className="relative mx-auto w-full max-w-[22rem] lg:col-span-6 lg:max-w-none">
          <div className="relative mx-auto w-[74%] max-w-[20rem] sm:w-[62%] lg:w-[23rem]">
            <motion.div
              initial={{ opacity: 0, y: 60, rotate: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 1.1, ease }}
              style={{ perspective: 1600 }}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                // Rotations passées à Framer Motion : il compose lui-même la
                // transformation avec le flottement vertical.
                style={{ rotateY: -14, rotateX: 6, rotateZ: 2 }}
                className="[transform-style:preserve-3d]"
              >
                <SmartphoneMockup
                  src={homeShot}
                  srcDark={homeShotDark}
                  alt="L'écran d'accueil de YOONBI : la carte de Liberté 6 avec les arrêts de bus et du BRT autour de vous, et le champ « Où allez-vous ? »"
                />
              </motion.div>
            </motion.div>

            <FloatingCard delay={0.9} className="top-[14%] -left-[12%] w-[13.5rem] sm:-left-[46%] lg:-left-[52%]">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-wash text-brand-deep">
                  <MapPin size={18} strokeWidth={2.4} />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.6875rem] font-semibold text-ink-faint">Arrêt le plus proche</p>
                  <p className="truncate text-sm font-extrabold">Liberté 6, à 192 m</p>
                </div>
              </div>
              <div className="mt-2.5 flex gap-1.5">
                <span className="rounded-md bg-[#00A99D] px-1.5 py-0.5 text-[0.6875rem] font-bold text-white">B1</span>
                <span className="rounded-md bg-[#1D4ED8] px-1.5 py-0.5 text-[0.6875rem] font-bold text-white">121</span>
                <span className="rounded-md bg-[#1D4ED8] px-1.5 py-0.5 text-[0.6875rem] font-bold text-white">319</span>
              </div>
            </FloatingCard>

            <FloatingCard delay={1.1} className="top-[52%] -right-[24%] hidden w-[14.5rem] sm:block sm:-right-[40%] lg:-right-[30%]">
              <div className="flex items-start gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#00A99D] text-sm font-extrabold text-white">
                  B1
                </span>
                <div>
                  <p className="text-sm leading-snug font-extrabold">Direction Petersen</p>
                  <p className="mt-0.5 text-[0.8125rem] leading-snug text-ink-soft">Descendre à Place de la Nation, dans 6 arrêts</p>
                </div>
              </div>
            </FloatingCard>

            <FloatingCard delay={1.3} className="-bottom-[4%] -left-[6%] flex gap-4 sm:-left-[28%]">
              <div className="flex items-center gap-2">
                <Clock3 size={17} className="text-brand-deep" strokeWidth={2.4} />
                <span className="text-[0.9375rem] font-extrabold">25 min</span>
              </div>
              <span aria-hidden className="w-px self-stretch bg-line" />
              <div className="flex items-center gap-2">
                <Wallet size={17} className="text-brand-deep" strokeWidth={2.4} />
                <span className="text-[0.9375rem] font-extrabold">400 FCFA</span>
              </div>
            </FloatingCard>
          </div>
        </div>
      </div>
    </section>
  )
}
