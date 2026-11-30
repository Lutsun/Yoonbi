import { useCallback, useState } from 'react'

export type Theme = 'light' | 'dark'
const KEY = 'yoonbi-theme'

// Le thème est posé sur <html> par index.html avant l'affichage (choix
// enregistré, sinon celui du système) ; ce hook le lit et le change.
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  const toggle = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', next === 'dark')
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* navigation privée : le choix vaut pour la visite en cours */
    }
    setTheme(next)
  }, [theme])

  return { theme, toggle }
}
