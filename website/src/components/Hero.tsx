import { Clock3, Wallet } from 'lucide-react'
import { SCREENS } from '../config/screens'
import Button from './Button'
import Phone from './Phone'

// Les réseaux, avec la couleur que l'app leur donne sur la carte.
const CHIPS = [
  { label: 'BRT', color: 'bg-brt', pos: 'top-[9%] left-[4%]', delay: '0.9s' },
  { label: 'Dakar Dem Dikk', color: 'bg-ddd', pos: 'top-[20%] right-[3%]', delay: '1.05s' },
  { label: 'Tata AFTU', color: 'bg-aftu', pos: 'bottom-[30%] left-[1%]', delay: '1.2s' },
  { label: 'TER', color: 'bg-ter', pos: 'bottom-[38%] right-[6%]', delay: '1.35s' },
]

export default function Hero() {
  return (
    <section id="accueil" className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-12 pb-20 sm:px-8 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <div className="lg:col-span-5">
          <h1
            className="animate-rise text-[clamp(2.75rem,6vw,4.6rem)] leading-[1.03] font-semibold tracking-[-0.045em]"
          >
            Le Sénégal se déplace <span className="text-green">autrement.</span>
          </h1>
          <p className="animate-rise mt-6 max-w-[34rem] text-lg leading-relaxed text-fg/65 [animation-delay:0.1s] sm:text-xl">
            Yoonbi vous accompagne dans vos trajets en transport en commun à Dakar : les arrêts autour de vous, le
            meilleur trajet avec son prix, et le guidage jusqu'à destination.
          </p>
          <div className="animate-rise mt-9 flex flex-col gap-3 [animation-delay:0.2s] sm:flex-row">
            <Button>Essayer Yoonbi</Button>
            <Button href="#fonctionnalites" variant="outline">
              Découvrir l'application
            </Button>
          </div>
          <div className="animate-rise mt-10 flex items-center gap-5 text-sm text-fg/60 [animation-delay:0.3s]">
            <span className="flex items-center gap-2">
              <Clock3 size={17} className="text-green" aria-hidden />
              Durée du trajet
            </span>
            <span className="flex items-center gap-2">
              <Wallet size={17} className="text-green" aria-hidden />
              Prix en FCFA
            </span>
          </div>
        </div>

        {/* Trois écrans de l'app en éventail, sur un panneau vert pâle, avec les
            réseaux couverts autour. */}
        <div className="lg:col-span-7">
          <div className="relative mx-auto h-[30rem] max-w-[40rem] overflow-hidden rounded-[2.5rem] bg-[#e8f8ee] sm:h-[38rem] dark:bg-[#11261a]">
            <div className="absolute inset-x-0 top-12 flex justify-center sm:top-16">
              <div className="relative w-[15rem] sm:w-[17.5rem]">
                <Phone
                  screen={SCREENS.lines}
                  className="animate-rise absolute top-10 right-[62%] hidden w-[88%] -rotate-[8deg] [animation-delay:0.35s] sm:block"
                />
                <Phone
                  screen={SCREENS.nav}
                  className="animate-rise absolute top-10 left-[62%] hidden w-[88%] rotate-[8deg] [animation-delay:0.5s] sm:block"
                />
                <Phone screen={SCREENS.home} priority className="animate-rise relative z-10 [animation-delay:0.2s]" />
              </div>
            </div>

            {CHIPS.map((chip) => (
              <span
                key={chip.label}
                className={`animate-rise absolute z-20 hidden sm:block ${chip.pos}`}
                style={{ animationDelay: chip.delay }}
              >
                <span
                  className="animate-float flex items-center gap-2 rounded-full bg-white py-2 pr-4 pl-2.5 text-sm font-semibold text-black shadow-[0_12px_30px_-12px_rgba(17,17,17,0.35)]"
                  style={{ animationDelay: chip.delay }}
                >
                  <span className={`h-3 w-3 rounded-full ${chip.color}`} aria-hidden />
                  {chip.label}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
