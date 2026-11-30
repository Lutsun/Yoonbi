import QRCode from 'react-qr-code'
import { appConfig, hasAppUrl } from '../config/appConfig'
import Button from './Button'

export default function Download() {
  const shortUrl = appConfig.appUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <section id="decouvrir" className="border-b border-fg/10">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid items-center gap-12 rounded-[2rem] border border-fg/10 p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
          <div className="lg:col-span-7">
            <h2 className="max-w-md text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.04em]">
              Votre prochain trajet commence ici.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-fg/60">
              Découvrez une nouvelle manière de vous déplacer au Sénégal avec Yoonbi. L'application s'ouvre dans votre
              navigateur, sur téléphone comme sur ordinateur.
            </p>
            <div className="mt-9">
              <Button>Essayer Yoonbi</Button>
            </div>
          </div>

          {hasAppUrl && (
            <div className="flex items-center gap-6 lg:col-span-5 lg:flex-col lg:items-end lg:text-right">
              {/* Le QR code reste noir sur blanc dans les deux thèmes : c'est ce que
                  les appareils photo lisent le mieux. */}
              <a
                href={appConfig.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ouvrir Yoonbi"
                className="shrink-0 rounded-2xl bg-white p-3 ring-1 ring-black/10"
              >
                <QRCode
                  value={appConfig.appUrl}
                  size={200}
                  fgColor="#111111"
                  bgColor="#FFFFFF"
                  level="M"
                  title="QR code vers l'application Yoonbi"
                  className="h-auto w-28 sm:w-40"
                />
              </a>
              <p className="text-fg/60">
                <span className="block font-medium text-fg">Scannez pour ouvrir Yoonbi</span>
                <span className="mt-1 block text-sm whitespace-nowrap">{shortUrl}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
