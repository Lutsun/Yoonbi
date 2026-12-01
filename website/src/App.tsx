import { useEffect } from 'react'
import { startSmoothScroll, stopSmoothScroll } from './lib/smooth'
import Home from './pages/Home'

export default function App() {
  useEffect(() => {
    startSmoothScroll()
    return stopSmoothScroll
  }, [])
  return <Home />
}
