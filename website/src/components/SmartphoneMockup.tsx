import type { CSSProperties } from 'react'

type Props = {
  src: string
  /** Même écran avec l'app en mode sombre, affiché quand le site l'est aussi. */
  srcDark?: string
  alt: string
  className?: string
  style?: CSSProperties
  /** Chargement différé pour les téléphones hors du premier écran. */
  lazy?: boolean
}

// Un iPhone dessiné en CSS autour d'une vraie capture de l'app. La capture
// contient déjà l'îlot dynamique et la barre d'état : le cadre n'ajoute que le
// contour en titane, les boutons latéraux et un léger reflet.
export default function SmartphoneMockup({ src, srcDark, alt, className = '', style, lazy = false }: Props) {
  return (
    <div className={`relative ${className}`} style={style}>
      {/* Boutons latéraux */}
      <span aria-hidden className="absolute -left-[2px] top-[18%] h-[6%] w-[3px] rounded-l bg-[#2b2f2d]" />
      <span aria-hidden className="absolute -left-[2px] top-[27%] h-[9%] w-[3px] rounded-l bg-[#2b2f2d]" />
      <span aria-hidden className="absolute -right-[2px] top-[24%] h-[12%] w-[3px] rounded-r bg-[#2b2f2d]" />

      <div className="relative rounded-[13.5%/6.4%] bg-gradient-to-br from-[#4a4f4c] via-[#1c1e1d] to-[#3a3e3c] p-[1.6%] shadow-[0_50px_90px_-30px_rgba(17,17,17,0.55),0_18px_36px_-18px_rgba(17,17,17,0.45)]">
        <div className="relative rounded-[12.4%/5.8%] bg-ink p-[2.4%]">
          <div className="relative overflow-hidden rounded-[10.6%/4.9%] bg-[#f6f8f7]">
            <img
              src={src}
              alt={alt}
              width={860}
              height={1864}
              loading={lazy ? 'lazy' : 'eager'}
              decoding="async"
              className={`block h-auto w-full ${srcDark ? 'dark:hidden' : ''}`}
            />
            {srcDark && (
              <img
                src={srcDark}
                alt={alt}
                width={860}
                height={1864}
                // Différée : l'écran du thème non affiché n'est jamais téléchargé.
                loading="lazy"
                decoding="async"
                className="hidden h-auto w-full dark:block"
              />
            )}
            {/* Reflet du verre */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.06)_28%,transparent_42%)]"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
