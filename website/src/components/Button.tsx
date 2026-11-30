import type { ReactNode } from 'react'
import { appConfig } from '../config/appConfig'

type Props = {
  children: ReactNode
  /** Lien interne (#section). Sans href, le bouton ouvre l'application. */
  href?: string
  variant?: 'green' | 'solid' | 'outline'
  size?: 'sm' | 'md'
  className?: string
}

const VARIANTS = {
  // Le vert de la marque avec un texte noir, comme le « bi » du logo.
  green: 'bg-green text-black hover:bg-[#15a249]',
  solid: 'bg-fg text-bg hover:bg-fg/85',
  outline: 'border border-fg/20 text-fg hover:border-fg/50 hover:bg-fg/[0.03]',
}

export default function Button({ children, href, variant = 'green', size = 'md', className = '' }: Props) {
  const toApp = !href
  return (
    <a
      href={href ?? appConfig.appUrl}
      {...(toApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors ${
        size === 'sm' ? 'h-9 px-4 text-sm' : 'h-12 px-6 text-[0.9375rem]'
      } ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </a>
  )
}
