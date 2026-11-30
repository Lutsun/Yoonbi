import { MotionConfig } from 'framer-motion'
import Home from './pages/Home'

// MotionConfig « user » : les animations s'effacent pour les visiteurs qui ont
// demandé à réduire les mouvements dans leur système.
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Home />
    </MotionConfig>
  )
}
