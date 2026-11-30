// Chiffres réels du réseau dans Yoonbi, relevés dans la base le 30 novembre
// 2026. À mettre à jour quand des lignes sont ajoutées.
const FACTS = [
  { value: '4', label: 'réseaux : BRT, Dakar Dem Dikk, Tata AFTU et TER' },
  { value: '32', label: 'lignes de bus et de train' },
  { value: '122', label: 'arrêts et gares sur la carte' },
]

export default function About() {
  return (
    <section id="a-propos" className="border-b border-fg/10">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.04em] lg:col-span-6">
            Une nouvelle vision de la mobilité urbaine.
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-fg/60 lg:col-span-6 lg:pt-2">
            <p>
              À Dakar, les transports en commun desservent toute la ville. Mais savoir quel arrêt rejoindre, quelle
              ligne prendre et où descendre n'est pas toujours simple, surtout quand on ne connaît pas le trajet.
            </p>
            <p>
              Yoonbi rassemble ces informations dans une seule application, et vous les donne au moment où vous en
              avez besoin : avant de partir, puis tout au long du trajet.
            </p>
          </div>
        </div>

        <dl className="mt-16 grid border-t border-fg/10 sm:mt-20 sm:grid-cols-3">
          {FACTS.map((f) => (
            <div key={f.value} className="border-b border-fg/10 py-8 sm:border-b-0 sm:border-l sm:px-8 sm:first:border-l-0 sm:first:pl-0">
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-display text-5xl font-semibold tracking-[-0.05em]">{f.value}</dd>
              <dd aria-hidden className="mt-3 max-w-[16rem] text-fg/60">
                {f.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
