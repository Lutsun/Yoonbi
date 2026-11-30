import { appConfig } from '../config/appConfig'
import { NAV_LINKS } from '../config/navLinks'
import Wordmark from './Wordmark'

export default function Footer() {
  return (
    <footer>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Wordmark className="text-[1.75rem]" />
            <p className="mt-4 max-w-sm leading-relaxed text-fg/60">
              L'assistant de navigation des transports en commun au Sénégal.
            </p>
          </div>

          <nav aria-label="Plan du site" className="md:col-span-3">
            <p className="text-sm font-medium text-fg">Le site</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-fg/60 transition-colors hover:text-fg">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-sm font-medium text-fg">Contact</p>
            <ul className="mt-4 space-y-2.5 text-fg/60">
              <li>
                {appConfig.contactEmail ? (
                  <a href={`mailto:${appConfig.contactEmail}`} className="transition-colors hover:text-fg">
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

        <div className="mt-14 flex flex-col gap-3 border-t border-fg/10 pt-8 text-sm text-fg/50 sm:flex-row sm:justify-between">
          <p>© 2026 YOONBI. Tous droits réservés.</p>
          <p>YOONBI — Trouvez votre chemin, gagnez du temps !</p>
        </div>
      </div>
    </footer>
  )
}
