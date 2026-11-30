import { motion } from 'framer-motion'
import { B1_PATH, B1_STOPS, B1_VIEWBOX } from '../data/b1Route'

type Props = {
  className?: string
  /** Couleur du tracé — vert sur fond clair, noir sur fond vert. */
  stroke?: string
  stopFill?: string
  stopStroke?: string
  /** Dessine la ligne au chargement plutôt qu'à l'apparition à l'écran. */
  onLoad?: boolean
}

// Le motif du site : le tracé réel de la ligne BRT B1, avec ses 24 stations,
// qui se dessine une fois, comme un trajet qu'on suit du doigt sur la carte.
export default function RouteLine({ className = '', stroke = '#19B653', stopFill = 'var(--color-surface)', stopStroke = 'var(--color-fg)', onLoad = true }: Props) {
  const trigger = onLoad
    ? { animate: { pathLength: 1, opacity: 1 } }
    : { whileInView: { pathLength: 1, opacity: 1 }, viewport: { once: true, amount: 0.3 } }

  return (
    <svg viewBox={B1_VIEWBOX} className={className} aria-hidden fill="none">
      <motion.path
        d={B1_PATH}
        stroke={stroke}
        strokeOpacity={0.16}
        strokeWidth={34}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        {...trigger}
        transition={{ duration: 2.4, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
      />
      <motion.path
        d={B1_PATH}
        stroke={stroke}
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        {...trigger}
        transition={{ duration: 2.4, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
      />
      {B1_STOPS.map((stop, i) => (
        <motion.circle
          key={stop.name}
          cx={stop.x}
          cy={stop.y}
          r={11}
          fill={stopFill}
          stroke={stopStroke}
          strokeWidth={5}
          initial={{ scale: 0, opacity: 0 }}
          {...(onLoad
            ? { animate: { scale: 1, opacity: 1 } }
            : { whileInView: { scale: 1, opacity: 1 }, viewport: { once: true, amount: 0.3 } })}
          transition={{ delay: 0.3 + (i / B1_STOPS.length) * 2.3, duration: 0.35, ease: 'backOut' }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      ))}
    </svg>
  )
}
