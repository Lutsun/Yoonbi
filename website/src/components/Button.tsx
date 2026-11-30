import type { ReactNode } from 'react'
import { appConfig } from '../config/appConfig'

type Props = {
  children: ReactNode
  /** Lien interne (#section). Sans href, le bouton ouvre l'application. */
  href?: string
  variant?: 'solid' | 'outline'
  size?: 'sm' | 'md'
  className?: string
}

// Deux boutons seulement : plein (texte inversé) et contour. Pas d'ombre ni
// de lueur : le contraste suffit.
export default function Button({ children, href, variant = 'solid', size = 'md', className = '' }: Props) {
  const toApp = !href
  return (
    <a
      href={href ?? appConfig.appUrl}
      {...(toApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center justify-center rounded-full font-medium whitespace-nowrap transition-colors ${
        size === 'sm' ? 'h-9 px-4 text-sm' : 'h-12 px-6 text-[0.9375rem]'
      } ${
        variant === 'solid'
          ? 'bg-fg text-bg hover:bg-fg/85'
          : 'border border-fg/20 text-fg hover:border-fg/50'
      } ${className}`}
    >
      {children}
    </a>
  )
}
