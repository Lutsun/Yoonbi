import { Plus } from 'lucide-react'
import Button from './Button'
import Reveal from './Reveal'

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
    a: "Pas encore : Yoonbi ne connaît pas la position des bus en direct. Les durées sont estimées à partir des horaires et des fréquences publiés par chaque réseau.",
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
            <h2
              id="faq-titre"
              className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
            >
              Questions <span className="text-green">fréquentes.</span>
            </h2>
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
                  <span className="text-lg font-semibold tracking-[-0.01em] sm:text-xl">{item.q}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-fg/[0.06] transition-[rotate,background-color] duration-300 group-open:rotate-45 group-open:bg-green group-open:text-black">
                    <Plus size={18} strokeWidth={2.2} aria-hidden />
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
