import { SCREENS } from '../config/screens'
import Button from './Button'
import Phone from './Phone'

// Le haut de page : un titre net, une phrase, deux boutons, et deux vrais
// écrans de l'app. Pas d'effet : le produit parle de lui-même.
export default function Hero() {
  return (
    <section id="accueil">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pt-16 pb-24 sm:px-8 sm:pt-24 lg:grid-cols-12 lg:gap-10 lg:pb-32">
        <div className="lg:col-span-6">
          <h1 className="text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.05em]">
            Le Sénégal se déplace <span className="text-green">autrement.</span>
          </h1>
          <p className="mt-7 max-w-[30rem] text-lg leading-relaxed text-fg/60">
            Yoonbi trouve le meilleur trajet en transport en commun à Dakar, vous donne son prix et vous guide jusqu'à
            destination. BRT, Dakar Dem Dikk, Tata AFTU et TER, dans une seule application.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button>Essayer Yoonbi</Button>
            <Button href="#comment-ca-marche" variant="outline">
              Voir comment ça marche
            </Button>
          </div>
          <p className="mt-10 text-sm text-fg/45">Gratuit, dans votre navigateur. Bientôt sur iPhone et Android.</p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto flex h-[34rem] max-w-[36rem] items-center justify-center rounded-[2.5rem] bg-fg/[0.035] sm:h-[40rem]">
            <div className="relative w-[min(15rem,60vw)] sm:w-[16.5rem]">
              <Phone screen={SCREENS.detail} className="absolute top-10 left-[52%] hidden w-[90%] sm:block" />
              <Phone screen={SCREENS.network} priority className="relative z-10 sm:-translate-x-[22%]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
