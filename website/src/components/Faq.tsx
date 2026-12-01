import Button from './Button'
import Reveal from './Reveal'
import Words from './Words'

// Réponses fidèles au fonctionnement réel de l'application (tarifs : voir
// services/fares.ts ; signalements : Profil › Signaler un problème).
const QUESTIONS = [
  {
    q: 'Faut-il installer une application ?',
    a: "Non. Yoonbi s'ouvre directement dans le navigateur, sur téléphone comme sur ordinateur. L'application mobile arrive bientôt sur l'App Store et Google Play.",
  },
  {
    q: 'Quels transports sont couverts ?',
    a: "Sunu BRT, Dakar Dem Dikk, Tata AFTU et le TER : 32 lignes et 122 arrêts et gares, de Dakar jusqu'à l'aéroport AIBD.",
  },
  {
    q: 'Les prix affichés sont-ils exacts ?',
    a: "Pour le BRT et le TER, ce sont les tarifs officiels. Dakar Dem Dikk et Tata AFTU ne publient pas de grille par arrêt : le prix est estimé selon la distance et affiché avec « ≈ ». Un trajet avec correspondance compte un ticket par véhicule.",
  },
  {
    q: 'Comment Yoonbi choisit-il le trajet recommandé ?',
    a: "Il compare les trajets possibles, leur durée, la marche et les correspondances, et met en avant le plus adapté, en évitant la marche inutile et les lignes qui ne circulent peut-être plus à cette heure. Vous pouvez toujours choisir une autre option.",
  },
  {
    q: 'Les horaires sont-ils en temps réel ?',
    a: "Pas encore : Yoonbi ne connaît pas la position des bus en direct. Les durées sont estimées à partir des distances, des vitesses moyennes et des fréquences de passage de chaque réseau.",
  },
  {
    q: 'Une information est fausse, que faire ?',
    a: "Signalez-la depuis l'application : Profil › Signaler un problème, ou depuis la fiche de la ligne concernée. Chaque signalement est vérifié avant de corriger le réseau.",
  },
]

export default function Faq() {
  return (
    <section aria-labelledby="faq-titre">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 sm:px-8 sm:pb-32 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Words
              id="faq-titre"
              parts={[{ text: 'Questions' }, { text: 'fréquentes.', className: 'text-green' }]}
              className="text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
            />
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-fg/65">
              Ce qu'il faut savoir avant votre premier trajet avec Yoonbi.
            </p>
            <div className="mt-8">
              <Button>Essayer Yoonbi</Button>
            </div>
          </div>
        </Reveal>

        <div className="divide-y divide-fg/10 border-y border-fg/10 lg:col-span-8">
          {QUESTIONS.map((item, i) => (
            <Reveal key={item.q} delay={i * 60}>
              <details className="group" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                  <span className="text-lg font-semibold tracking-[-0.015em] transition-colors group-hover:text-green-deep">{item.q}</span>
                  {/* Un « + » dessiné en deux traits, qui devient « − » à l'ouverture. */}
                  <span aria-hidden className="relative h-4 w-4 shrink-0">
                    <span className="absolute top-1/2 left-0 h-[2px] w-4 -translate-y-1/2 rounded-full bg-fg" />
                    <span className="absolute top-1/2 left-0 h-[2px] w-4 -translate-y-1/2 rotate-90 rounded-full bg-fg transition-[rotate] duration-300 group-open:rotate-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 text-lg leading-relaxed text-fg/65">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
