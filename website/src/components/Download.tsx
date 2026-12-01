import QRCode from 'react-qr-code'
import { appConfig, hasAppUrl } from '../config/appConfig'
import Reveal from './Reveal'
import Words from './Words'

export default function Download() {
  const shortUrl = appConfig.appUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <section id="decouvrir">
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32">
        <Reveal className="grid items-center gap-12 overflow-hidden rounded-[2.5rem] bg-green p-8 text-black sm:p-12 lg:grid-cols-12 lg:p-16">
          <div className="lg:col-span-7">
            <Words
              parts={[{ text: 'Votre prochain trajet commence ici.' }]}
              className="max-w-xl text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
            />
            <p className="mt-6 max-w-md text-lg leading-relaxed text-black/75">
              Découvrez une nouvelle manière de vous déplacer au Sénégal avec Yoonbi.
            </p>
            <a
              href={appConfig.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex h-12 items-center justify-center rounded-full bg-black px-7 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-black/80"
            >
              Essayer Yoonbi
            </a>
          </div>

          {hasAppUrl && (
            <div className="lg:col-span-5 lg:justify-self-end">
              <a
                href={appConfig.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 rounded-[1.75rem] bg-white p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6 lg:w-[18rem] lg:flex-col lg:items-start"
              >
                <QRCode
                  value={appConfig.appUrl}
                  size={220}
                  fgColor="#111111"
                  bgColor="#FFFFFF"
                  level="M"
                  title="QR code vers l'application Yoonbi"
                  className="h-auto w-28 shrink-0 sm:w-32 lg:w-full"
                />
                <span>
                  <span className="block text-base font-semibold">Scannez pour ouvrir Yoonbi</span>
                  <span className="mt-1 block text-sm whitespace-nowrap text-[#0d7a37]">{shortUrl}</span>
                </span>
              </a>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
