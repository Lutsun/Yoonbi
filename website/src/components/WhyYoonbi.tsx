import { motion } from 'framer-motion'

const BENEFITS = [
  {
    title: 'Simple dès le premier trajet',
    text: "Une destination à indiquer, un trajet clair à suivre. Inutile de connaître le réseau par cœur pour s'y retrouver.",
  },
  {
    title: 'Des trajets mieux préparés',
    text: 'La durée, les minutes de marche, les correspondances et le prix sont connus avant de partir : vous choisissez en connaissance de cause.',
  },
  {
    title: "L'information à portée de main",
    text: "Les arrêts, les lignes, leurs horaires et leurs tarifs, sur votre téléphone comme sur ordinateur, directement dans le navigateur.",
  },
  {
    title: 'Pensé pour le Sénégal',
    text: 'Construit autour des réseaux de Dakar, le BRT, Dakar Dem Dikk, Tata AFTU et le TER, avec leurs tarifs en FCFA.',
  },
]

export default function WhyYoonbi() {
  return (
    <section className="py-24 sm:py-32" aria-labelledby="pourquoi-titre">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 id="pourquoi-titre" className="display text-[clamp(2.6rem,7vw,5rem)]">
              Se déplacer devient plus simple.
            </h2>
            <p className="lede mt-7 max-w-[26rem]">
              YOONBI ne remplace pas les bus : il vous aide à mieux les utiliser.
            </p>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {BENEFITS.map((b, i) => (
            <motion.li
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`relative border-t border-ink/10 py-10 pl-7 sm:pl-9 ${i === BENEFITS.length - 1 ? 'border-b' : ''}`}
            >
              <motion.span
                aria-hidden
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-10 left-0 h-[calc(100%-5rem)] w-[5px] origin-top rounded-full bg-brand"
              />
              <h3 className="text-[clamp(1.6rem,3.4vw,2.4rem)] leading-[1.08] font-extrabold tracking-[-0.03em]">{b.title}</h3>
              <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-ink-soft">{b.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
