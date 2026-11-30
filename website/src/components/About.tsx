import { motion } from 'framer-motion'
import detailShotDark from '../assets/screenshots/detail-dark.webp'
import detailShot from '../assets/screenshots/detail.webp'
import SmartphoneMockup from './SmartphoneMockup'

const QUESTIONS = [
  {
    q: 'Quel arrêt prendre ?',
    a: 'Les arrêts autour de vous, avec la distance à pied et les lignes qui y passent.',
  },
  {
    q: 'Quelle ligne suivre ?',
    a: 'Le trajet complet, avec les correspondances, la durée et le prix de chaque ticket.',
  },
  {
    q: 'Où descendre ?',
    a: "Le nombre d'arrêts restants pendant le trajet, et l'arrêt où descendre annoncé à l'avance.",
  },
]

const NETWORKS = [
  { name: 'BRT', color: '#00A99D' },
  { name: 'Dakar Dem Dikk', color: '#1D4ED8' },
  { name: 'Tata AFTU', color: '#F59E0B' },
  { name: 'TER', color: '#7C3AED' },
]

export default function About() {
  return (
    <section id="a-propos" className="bg-mist py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:order-2 lg:col-span-7 lg:pl-6">
          <h2 className="display max-w-[16ch] text-[clamp(2.4rem,6vw,4.25rem)]">
            Une nouvelle vision de la mobilité urbaine.
          </h2>
          <p className="lede mt-7 max-w-[38rem]">
            À Dakar, les transports en commun desservent toute la ville, mais savoir quel arrêt rejoindre, quelle ligne
            suivre et comment arriver à destination n'est pas toujours simple. YOONBI rassemble ces informations au même
            endroit et vous les donne au moment où vous en avez besoin.
          </p>

          <dl className="mt-12 divide-y divide-fg/10 border-y border-fg/10">
            {QUESTIONS.map((item, i) => (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="grid gap-1.5 py-5 sm:grid-cols-[13rem_1fr] sm:gap-8"
              >
                <dt className="text-lg font-extrabold tracking-[-0.02em]">{item.q}</dt>
                <dd className="text-ink-soft">{item.a}</dd>
              </motion.div>
            ))}
          </dl>

          <div className="mt-10">
            <p className="text-sm font-semibold text-ink-faint">Les réseaux réunis dans l'application</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {NETWORKS.map((n) => (
                <li
                  key={n.name}
                  className="flex items-center gap-2 rounded-full bg-card py-1.5 pr-3.5 pl-2.5 text-sm font-bold shadow-[0_0_0_1px_var(--color-line)]"
                >
                  <span aria-hidden className="h-2.5 w-2.5 rounded-[3px]" style={{ background: n.color }} />
                  {n.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative lg:order-1 lg:col-span-5">
          <div aria-hidden className="absolute inset-x-[8%] top-[10%] bottom-[6%] rounded-[2.5rem] bg-brand" />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-[66%] max-w-[19rem]"
          >
            <SmartphoneMockup
              lazy
              src={detailShot}
              srcDark={detailShotDark}
              alt="L'itinéraire détaillé dans YOONBI : 25 minutes, 400 FCFA, marcher jusqu'à Liberté 6, prendre le B1 direction Petersen et descendre à Place de la Nation"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
