import logo from '../assets/logo/yoonbi-logo@1x.png'
import logo2x from '../assets/logo/yoonbi-logo.png'
import wordmark from '../assets/logo/yoonbi-wordmark.png'

type Props = { className?: string; variant?: 'block' | 'wordmark' }

// « block » : le logo officiel, mot-symbole sur fond vert.
// « wordmark » : le mot-symbole seul (Yoon blanc, bi noir), pour les fonds verts.
export default function Logo({ className = 'h-9', variant = 'block' }: Props) {
  if (variant === 'wordmark') {
    return <img src={wordmark} alt="YOONBI" width={700} height={160} className={`w-auto ${className}`} />
  }
  return (
    <img
      src={logo}
      srcSet={`${logo} 1x, ${logo2x} 2x`}
      alt="YOONBI"
      width={391}
      height={125}
      className={`w-auto rounded-[0.55rem] ${className}`}
    />
  )
}
