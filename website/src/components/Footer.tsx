import { appConfig } from '../config/appConfig'
import { NAV_LINKS } from '../config/navLinks'
import Wordmark from './Wordmark'

const NETWORKS = [
  { label: 'BRT', color: 'bg-brt' },
  { label: 'Dakar Dem Dikk', color: 'bg-ddd' },
  { label: 'Tata AFTU', color: 'bg-aftu' },
  { label: 'TER', color: 'bg-ter' },
]

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-fg/10">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark className="text-[2rem]" />
            <p className="mt-4 max-w-sm leading-relaxed text-fg/65">
              L'assistant de navigation des transports en commun au Sénégal.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-fg/65">
              {NETWORKS.map((n) => (
                <li key={n.label} className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${n.color}`} aria-hidden />
                  {n.label}
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Plan du site" className="md:col-span-3 md:col-start-7">
            <p className="text-sm font-semibold">Le site</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-fg/65 transition-colors hover:text-green">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={appConfig.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-green-deep transition-colors hover:text-green"
                >
                  Essayer Yoonbi
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold">Contact</p>
            <ul className="mt-4 space-y-2.5 text-fg/65">
              <li>
                {appConfig.contactEmail ? (
                  <a href={`mailto:${appConfig.contactEmail}`} className="transition-colors hover:text-green">
                    {appConfig.contactEmail}
                  </a>
                ) : (
                  'Adresse de contact bientôt disponible'
                )}
              </li>
              <li>Dakar, Sénégal</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-fg/10 pt-8 text-sm text-fg/55 sm:flex-row sm:justify-between">
          <p>© 2026 YOONBI. Tous droits réservés.</p>
          <p>
            YOONBI — <span className="text-green-deep">Trouvez votre chemin, gagnez du temps !</span>
          </p>
        </div>
      </div>
      {/* Le mot-symbole en très grand, coupé par le bas de la page. */}
      <p
        aria-hidden
        className="-mb-[0.22em] overflow-hidden text-center font-display text-[24vw] leading-[0.85] font-semibold tracking-[-0.07em] select-none"
      >
        <span className="text-green">Yoon</span>
        <span className="text-fg/90">bi</span>
      </p>
    </footer>
  )
}
