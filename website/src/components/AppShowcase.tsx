import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import detailShotDark from '../assets/screenshots/detail-dark.webp'
import detailShot from '../assets/screenshots/detail.webp'
import homeShotDark from '../assets/screenshots/home-dark.webp'
import homeShot from '../assets/screenshots/home.webp'
import navShotDark from '../assets/screenshots/nav-dark.webp'
import navShot from '../assets/screenshots/nav.webp'
import SmartphoneMockup from './SmartphoneMockup'

// Trois captures du même trajet, Liberté 6 → Place de la Nation : la carte,
// l'itinéraire, puis le guidage dans le BRT.
const SCREENS = [
  {
    src: homeShot,
    srcDark: homeShotDark,
    title: 'Trouver',
    text: 'La carte des arrêts autour de vous et la recherche de destination.',
    alt: "Écran d'accueil de YOONBI : la carte avec les arrêts autour de Liberté 6 et le champ « Où allez-vous ? »",
  },
  {
    src: detailShot,
    srcDark: detailShotDark,
    title: 'Choisir',
    text: "L'itinéraire étape par étape, avec la durée, le prix et les minutes de marche.",
    alt: 'Itinéraire YOONBI : 25 minutes, 400 FCFA, prendre le B1 direction Petersen et descendre à Place de la Nation',
  },
  {
    src: navShot,
    srcDark: navShotDark,
    title: 'Suivre',
    text: "Le guidage en direct : la ligne à suivre, les arrêts restants, l'arrêt où descendre.",
    alt: 'Guidage YOONBI dans le BRT B1 : « Descendez à Place de la Nation, encore 4 arrêts, prochain : Liberté 1 »',
  },
]

export default function AppShowcase() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // Les téléphones latéraux montent un peu moins vite que celui du centre.
  const sideY = useTransform(scrollYProgress, [0, 1], [70, -30])
  const centerY = useTransform(scrollYProgress, [0, 1], [20, -60])

  return (
    <section id="decouvrir" className="overflow-hidden bg-deep py-24 text-white sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="display text-[clamp(2.4rem,6.5vw,4.75rem)]">Découvrez YOONBI en action.</h2>
          <p className="mx-auto mt-6 max-w-[34rem] text-lg leading-relaxed text-white/65">
            Un même trajet, de Liberté 6 à la Place de la Nation, tel que vous le vivez dans l'application.
          </p>
        </div>

        {/* Ordinateur et tablette : les trois téléphones côte à côte. */}
        <div ref={ref} className="mt-20 hidden grid-cols-3 items-start gap-8 md:grid lg:gap-14">
          {SCREENS.map((screen, i) => (
            <motion.figure key={screen.title} style={{ y: i === 1 ? centerY : sideY }} className="flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={`w-full ${i === 1 ? 'max-w-[19.5rem]' : 'max-w-[17rem]'}`}
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
                >
                  <SmartphoneMockup lazy src={screen.src} srcDark={screen.srcDark} alt={screen.alt} />
                </motion.div>
              </motion.div>
              <figcaption className="mt-10 max-w-[17rem] text-center">
                <p className="text-xl font-extrabold tracking-[-0.02em]">
                  <span className="text-brand">{i + 1}.</span> {screen.title}
                </p>
                <p className="mt-2 leading-relaxed text-white/60">{screen.text}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Téléphone : un carrousel qu'on fait glisser du doigt. */}
        <div className="-mx-5 mt-14 md:hidden">
          <ul className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SCREENS.map((screen, i) => (
              <li key={screen.title} className="w-[72%] shrink-0 snap-center">
                <SmartphoneMockup lazy src={screen.src} srcDark={screen.srcDark} alt={screen.alt} />
                <p className="mt-7 text-lg font-extrabold">
                  <span className="text-brand">{i + 1}.</span> {screen.title}
                </p>
                <p className="mt-1.5 leading-relaxed text-white/60">{screen.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 px-5 text-sm text-white/45">Faites glisser pour voir les trois écrans.</p>
        </div>
      </div>
    </section>
  )
}
