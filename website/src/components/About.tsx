import CountUp from './CountUp'
import Reveal from './Reveal'

// Chiffres réels du réseau dans Yoonbi, relevés dans la base le 30 novembre
// 2026. À mettre à jour quand des lignes sont ajoutées.
const FACTS = [
  { value: 4, label: 'réseaux : BRT, Dakar Dem Dikk, Tata AFTU et TER', color: 'text-green' },
  { value: 32, label: 'lignes de bus et de train', color: 'text-brt' },
  { value: 122, label: 'arrêts et gares sur la carte', color: 'text-ddd dark:text-[#6d8ff0]' },
]

export default function About() {
  return (
    <section id="a-propos">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <h2 className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.04em]">
              Une nouvelle vision de la <span className="text-green">mobilité urbaine.</span>
            </h2>
          </Reveal>
          <Reveal className="space-y-5 text-lg leading-relaxed text-fg/65 lg:col-span-6 lg:pt-2" delay={120}>
            <p>
              À Dakar, les transports en commun desservent toute la ville. Mais savoir quel arrêt rejoindre, quelle
              ligne prendre et où descendre n'est pas toujours simple, surtout quand on ne connaît pas le trajet.
            </p>
            <p>
              Yoonbi rassemble ces informations dans une seule application, et vous les donne au moment où vous en
              avez besoin : avant de partir, puis tout au long du trajet.
            </p>
          </Reveal>
        </div>

        <dl className="mt-16 grid gap-4 sm:mt-20 sm:grid-cols-3">
          {FACTS.map((f, i) => (
            <Reveal key={f.value} delay={i * 120} className="rounded-[1.75rem] border border-fg/10 p-8">
              <dt className="sr-only">{f.label}</dt>
              <dd className={`font-display text-6xl font-semibold tracking-[-0.05em] ${f.color}`}>
                <CountUp to={f.value} />
              </dd>
              <dd aria-hidden className="mt-3 max-w-[16rem] text-fg/65">
                {f.label}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
