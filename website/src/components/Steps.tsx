import Reveal from './Reveal'

// Les trois gestes d'un trajet avec Yoonbi, dans l'ordre : d'où la numérotation.
const STEPS = [
  {
    title: 'Indiquez votre destination',
    text: 'Un arrêt, un quartier ou un lieu : Yoonbi part de votre position.',
    color: 'bg-green text-black',
  },
  {
    title: 'Choisissez votre trajet',
    text: 'Comparez la durée, la marche, les correspondances et le prix.',
    color: 'bg-brt text-white',
  },
  {
    title: 'Laissez-vous guider',
    text: "Yoonbi vous suit pas à pas, jusqu'à « Vous êtes arrivé à destination ».",
    color: 'bg-ddd text-white',
  },
]

export default function Steps() {
  return (
    <section aria-labelledby="etapes-titre">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <h2
            id="etapes-titre"
            className="max-w-xl text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
          >
            Trois étapes, et vous êtes en route.
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 140} className="rounded-[2rem] border border-fg/10 p-8">
              <span className={`grid h-12 w-12 place-items-center rounded-full font-display text-lg font-semibold ${step.color}`}>
                {i + 1}
              </span>
              <h3 className="mt-8 text-2xl leading-tight font-semibold tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-fg/65">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
