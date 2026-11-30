// Le nom de marque tel que l'application l'écrit : « Yoon » en vert, « bi »
// dans la couleur du texte (noir en thème clair, blanc en thème sombre).
export default function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display font-bold tracking-[-0.04em] ${className}`}>
      <span className="text-green">Yoon</span>
      <span className="text-fg">bi</span>
    </span>
  )
}
