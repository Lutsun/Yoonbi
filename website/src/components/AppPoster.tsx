import poster from '../assets/images/yoonbi-affiche.webp'
import Button from './Button'

const AVAILABILITY = [
  { device: 'Navigateur', status: 'Disponible maintenant', now: true },
  { device: 'iPhone', status: 'Bientôt sur l’App Store', now: false },
  { device: 'Android', status: 'Bientôt sur Google Play', now: false },
]

// L'affiche officielle, posée simplement à côté du texte.
export default function AppPoster() {
  return (
    <section aria-labelledby="affiche-titre">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid items-center gap-14 overflow-hidden rounded-[2.5rem] bg-black p-8 text-white sm:p-12 lg:grid-cols-12 lg:gap-10 lg:p-20 dark:ring-1 dark:ring-white/10">
          <div className="lg:col-span-6">
            <h2
              id="affiche-titre"
              className="text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
            >
              Bientôt dans votre <span className="text-green">poche.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60">
              L'application mobile arrive bientôt sur les stores. En attendant, Yoonbi fonctionne déjà dans votre
              navigateur, sans rien installer.
            </p>

            <dl className="mt-10 max-w-md border-t border-white/10">
              {AVAILABILITY.map((a) => (
                <div key={a.device} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-4">
                  <dt className="font-medium">{a.device}</dt>
                  <dd className={a.now ? 'text-green' : 'text-white/50'}>{a.status}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <Button>Essayer Yoonbi</Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src={poster}
              alt="Affiche Yoonbi : « Trouvez votre chemin, gagnez du temps ! », une main tient un iPhone affichant la carte des arrêts de Dakar, avec la mention « Bientôt disponible »"
              width={906}
              height={1737}
              loading="lazy"
              decoding="async"
              className="mx-auto block h-auto w-[min(21rem,80vw)] lg:w-[23rem]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
