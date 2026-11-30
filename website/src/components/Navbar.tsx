import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../config/navLinks'
import { useTheme } from '../hooks/useTheme'
import Button from './Button'
import Wordmark from './Wordmark'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const themeLabel = theme === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre'

  return (
    <header
      className={`sticky top-0 z-50 bg-bg transition-[border-color] ${
        scrolled || open ? 'border-b border-fg/10' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Navigation principale" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#accueil" aria-label="Yoonbi, retour à l'accueil" onClick={() => setOpen(false)}>
          <Wordmark className="text-[1.5rem]" />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className="text-[0.9375rem] font-medium text-fg/65 transition-colors hover:text-green">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggle}
            aria-label={themeLabel}
            title={themeLabel}
            className="grid h-9 w-9 place-items-center rounded-full text-fg/70 transition-colors hover:bg-fg/[0.06] hover:text-fg"
          >
            {theme === 'dark' ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
          </button>
          <span className="ml-1 hidden sm:block">
            <Button size="sm">Essayer Yoonbi</Button>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="grid h-9 w-9 place-items-center rounded-full text-fg transition-colors hover:bg-fg/[0.06] md:hidden"
          >
            {open ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="menu-mobile" className="border-t border-fg/10 bg-bg md:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="block border-b border-fg/10 py-4 text-lg last:border-0"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-5 pt-2 pb-6">
            <Button className="w-full">Essayer Yoonbi</Button>
          </div>
        </div>
      )}
    </header>
  )
}
