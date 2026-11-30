import type { ReactNode } from 'react'
import { appConfig } from '../config/appConfig'

type Variant = 'primary' | 'dark' | 'ghost'

const styles: Record<Variant, string> = {
  // Vert du logo, texte noir : 7,6:1 de contraste, comme le « bi » du logo.
  primary: 'bg-brand text-ink hover:bg-[#15a249] shadow-[0_8px_24px_-10px_rgba(25,182,83,0.75)]',
  dark: 'bg-ink text-white hover:bg-[#2a2a2a] dark:ring-1 dark:ring-inset dark:ring-white/10',
  ghost: 'bg-transparent text-fg ring-1 ring-inset ring-fg/15 hover:ring-fg/40 hover:bg-fg/[0.04]',
}

type Props = {
  children: ReactNode
  variant?: Variant
  /** Lien interne (#section). Sans href, le bouton ouvre l'application. */
  href?: string
  className?: string
  size?: 'md' | 'lg'
}

export default function Button({ children, variant = 'primary', href, className = '', size = 'md' }: Props) {
  const toApp = !href
  const target = href ?? appConfig.appUrl
  return (
    <a
      href={target}
      {...(toApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-[-0.01em] transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.98] ${
        size === 'lg' ? 'h-14 px-7 text-[1.0625rem]' : 'h-11 px-5 text-[0.9375rem]'
      } ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  )
}
