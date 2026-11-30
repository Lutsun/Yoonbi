import { motion } from 'framer-motion'
import QRCode from 'react-qr-code'
import { appConfig, hasAppUrl } from '../config/appConfig'
import Button from './Button'
import RouteLine from './RouteLine'

export default function CTASection() {
  const shortUrl = appConfig.appUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <section id="essayer" className="relative overflow-hidden bg-brand py-24 text-ink sm:py-32" aria-labelledby="cta-titre">
      <RouteLine
        onLoad={false}
        stroke="#111111"
        stopFill="#19B653"
        stopStroke="#111111"
        className="pointer-events-none absolute -top-[10%] -right-[18%] h-[130%] w-auto opacity-[0.22] sm:-right-[6%]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="cta-titre" className="display max-w-[14ch] text-[clamp(2.8rem,8vw,5.75rem)]">
            Votre prochain trajet commence ici.
          </h2>
          <p className="mt-7 max-w-[30rem] text-lg leading-relaxed font-medium text-ink/75 sm:text-xl">
            Découvrez une nouvelle manière de vous déplacer au Sénégal avec YOONBI.
          </p>
          <div className="mt-10">
            <Button size="lg" variant="dark">
              Essayer YOONBI
            </Button>
          </div>
        </div>

        {hasAppUrl && (
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:justify-self-end"
          >
            <a
              href={appConfig.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center gap-5 rounded-[1.75rem] bg-white p-5 shadow-[0_30px_60px_-30px_rgba(17,17,17,0.5)] transition-transform duration-300 hover:-translate-y-1 sm:max-w-none sm:flex-col sm:items-start sm:p-7 lg:w-[19rem]"
            >
              <QRCode
                value={appConfig.appUrl}
                size={240}
                fgColor="#111111"
                bgColor="#FFFFFF"
                level="M"
                title="QR code vers l'application YOONBI"
                className="h-auto w-28 shrink-0 sm:w-full"
              />
              <span>
                <span className="block text-base font-extrabold tracking-[-0.01em] sm:text-lg">
                  Scannez pour ouvrir YOONBI
                </span>
                <span className="mt-1 block text-sm font-semibold whitespace-nowrap text-[#0d7a37]">{shortUrl}</span>
              </span>
            </a>
          </motion.div>
        )}
      </div>
    </section>
  )
}
