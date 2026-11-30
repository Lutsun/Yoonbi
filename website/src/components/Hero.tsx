import { SCREENS } from '../config/screens'
import Button from './Button'
import Phone from './Phone'

export default function Hero() {
  return (
    <section id="accueil" className="border-b border-fg/10">
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-[clamp(2.6rem,6.4vw,4.75rem)] leading-[1.04] font-semibold tracking-[-0.045em]">
            Le Sénégal se déplace autrement.
          </h1>
          <p className="mx-auto mt-6 max-w-[38rem] text-lg leading-relaxed text-fg/60 sm:text-xl">
            Yoonbi vous aide à prendre les transports en commun à Dakar : les arrêts autour de vous, le meilleur
            trajet avec son prix, et le guidage jusqu'à destination.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button>Essayer Yoonbi</Button>
            <Button href="#fonctionnalites" variant="outline">
              Voir l'application
            </Button>
          </div>
        </div>

        {/* Trois écrans de l'app, coupés par le filet du bas de la section. */}
        <div className="relative mx-auto mt-16 h-[26rem] max-w-4xl overflow-hidden sm:mt-20 sm:h-[34rem]">
          <div className="absolute inset-x-0 top-0 flex items-start justify-center gap-6 lg:gap-10">
            <Phone screen={SCREENS.lines} className="mt-16 hidden w-[15.5rem] md:block" />
            <Phone screen={SCREENS.home} priority className="w-[16rem] sm:w-[18rem]" />
            <Phone screen={SCREENS.detail} className="mt-16 hidden w-[15.5rem] md:block" />
          </div>
        </div>
      </div>
    </section>
  )
}
