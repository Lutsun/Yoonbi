import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { PointerEvent } from 'react'
import poster from '../assets/images/yoonbi-affiche.webp'
import Button from './Button'

// L'affiche officielle de YOONBI. Elle s'incline légèrement sous la souris,
// comme une carte qu'on tient en main (rien ne bouge au doigt ni si le
// visiteur a demandé moins d'animations).
export default function AppPoster() {
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 160, damping: 18 })
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 160, damping: 18 })
  const glareX = useTransform(px, [-0.5, 0.5], ['20%', '80%'])

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <section className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="affiche-titre">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-6">
          {/* Halo vert derrière l'affiche */}
          <div
            aria-hidden
            className="absolute top-1/2 left-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/35 blur-[90px] dark:bg-brand/25"
          />
          <motion.div
            initial={{ opacity: 0, y: 50, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: -3 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-[78%] max-w-[23rem]"
            style={{ perspective: 1200 }}
          >
            <motion.div
              onPointerMove={onMove}
              onPointerLeave={onLeave}
              style={{ rotateX, rotateY }}
              className="relative rounded-[8.2%/4.3%] shadow-[0_60px_100px_-40px_rgba(17,17,17,0.6),0_20px_40px_-20px_rgba(25,182,83,0.5)]"
            >
              <img
                src={poster}
                alt="Affiche YOONBI : « Trouvez votre chemin, gagnez du temps ! », une main tient un iPhone affichant la carte des arrêts de Dakar, avec la mention « Bientôt disponible »"
                width={906}
                height={1737}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
              <motion.span
                aria-hidden
                style={{ left: glareX }}
                className="pointer-events-none absolute top-0 h-full w-1/2 -translate-x-1/2 bg-[linear-gradient(105deg,transparent,rgba(255,255,255,0.18),transparent)] mix-blend-overlay"
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <h2 id="affiche-titre" className="display text-[clamp(2.4rem,6vw,4.5rem)]">
            Bientôt dans votre poche.
          </h2>
          <p className="lede mt-7 max-w-[32rem]">
            L'application mobile YOONBI arrive bientôt sur les stores. Vous n'avez pas besoin de l'attendre : elle
            fonctionne déjà dans votre navigateur, sur téléphone comme sur ordinateur, sans rien installer.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="lg">Essayer YOONBI</Button>
            <Button size="lg" variant="ghost" href="#essayer">
              Scanner le QR code
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
