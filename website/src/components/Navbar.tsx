import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Button from './Button'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import { NAV_LINKS } from '../config/navLinks'


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('accueil')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Le lien de la section qui occupe le milieu de l'écran est souligné ; aucun
  // ne l'est sur les sections sans lien (Pourquoi, appel à l'action).
  useEffect(() => {
    const update = () => {
      const middle = window.innerHeight * 0.45
      const current = NAV_LINKS.find((l) => {
        const rect = document.getElementById(l.id)?.getBoundingClientRect()
        return rect && rect.top <= middle && rect.bottom > middle
      })
      setActive(current?.id ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Menu mobile ouvert : la page ne défile plus derrière, Échap le ferme.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-300 ${
        open ? 'bg-surface' : scrolled ? 'px-3 pt-3 sm:px-5' : ''
      }`}
    >
      {/* En haut de page, la barre se fond dans le héros ; au défilement, elle
          devient une pilule flottante en verre dépoli. */}
      <nav
        aria-label="Navigation principale"
        className={`mx-auto flex items-center justify-between transition-all duration-300 ease-out-soft ${
          scrolled && !open
            ? 'h-[3.75rem] max-w-6xl rounded-full bg-surface/80 pr-2 pl-4 shadow-[0_18px_40px_-24px_rgba(17,17,17,0.45)] ring-1 ring-fg/10 backdrop-blur-xl backdrop-saturate-150 sm:pl-5'
            : 'h-[4.25rem] max-w-7xl px-5 sm:px-8'
        }`}
      >
        <a href="#accueil" aria-label="YOONBI, retour à l'accueil" onClick={() => setOpen(false)} className="shrink-0">
          <Logo className="h-8 sm:h-9" />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className="group relative rounded-full px-4 py-2 text-[0.9375rem] font-semibold text-ink-soft transition-colors hover:text-fg aria-[current]:text-fg"
              >
                {link.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-4 -bottom-0.5 h-[2px] origin-left rounded-full bg-brand transition-transform duration-300 ease-out-soft ${
                    active === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <span className="hidden sm:block">
            <Button>Essayer YOONBI</Button>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="relative grid h-11 w-11 place-items-center rounded-full ring-1 ring-inset ring-fg/15 md:hidden"
          >
            <motion.span
              aria-hidden
              className="absolute h-[2px] w-5 rounded-full bg-fg"
              animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.span
              aria-hidden
              className="absolute h-[2px] w-5 rounded-full bg-fg"
              animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 4.25rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-surface md:hidden"
          >
            <div className="flex h-full flex-col px-5 pt-6 pb-8">
              <ul className="flex flex-col">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.08, duration: 0.3 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between border-b border-line py-5 text-[1.75rem] font-extrabold tracking-[-0.03em]"
                    >
                      {link.label}
                      <span
                        aria-hidden
                        className={`h-2.5 w-2.5 rounded-full ${active === link.id ? 'bg-brand' : 'bg-line'}`}
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto">
                <Button size="lg" className="w-full">
                  Essayer YOONBI
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
