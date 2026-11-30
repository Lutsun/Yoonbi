import { Mail } from 'lucide-react'
import { appConfig } from '../config/appConfig'
import Logo from './Logo'
import { NAV_LINKS } from '../config/navLinks'

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-deep text-white dark:border-t dark:border-white/10">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo className="h-10" />
            <p className="mt-6 max-w-[22rem] leading-relaxed text-white/60">
              L'assistant de navigation des transports en commun au Sénégal : arrêts, itinéraires et guidage, pour se
              déplacer à Dakar en toute confiance.
            </p>
          </div>

          <nav aria-label="Plan du site" className="md:col-span-3">
            <p className="text-sm font-bold text-white/45">Le site</p>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="font-semibold text-white/85 transition-colors hover:text-brand">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={appConfig.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand transition-colors hover:text-white"
                >
                  Essayer YOONBI
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-sm font-bold text-white/45">Contact</p>
            {appConfig.contactEmail ? (
              <a
                href={`mailto:${appConfig.contactEmail}`}
                className="mt-4 inline-flex items-center gap-2.5 font-semibold text-white/85 hover:text-brand"
              >
                <Mail size={18} aria-hidden />
                {appConfig.contactEmail}
              </a>
            ) : (
              <p className="mt-4 flex items-center gap-2.5 text-white/60">
                <Mail size={18} aria-hidden />
                Adresse de contact bientôt disponible
              </p>
            )}
            <p className="mt-3 text-white/60">Dakar, Sénégal</p>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 YOONBI. Tous droits réservés.</p>
          <p className="font-semibold text-white/70">
            YOONBI — <span className="text-brand">Trouvez votre chemin, gagnez du temps !</span>
          </p>
        </div>
      </div>
      {/* Le mot-symbole en très grand, coupé par le bas de la page. */}
      <p
        aria-hidden
        className="-mb-[0.2em] text-center text-[25vw] leading-[0.8] font-extrabold tracking-[-0.07em] select-none"
      >
        <span className="text-white/[0.07]">Yoon</span>
        <span className="text-brand/25">bi</span>
      </p>
    </footer>
  )
}
