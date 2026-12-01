// Un nombre affiché tel quel (gardé comme composant pour les sections qui
// l'utilisent).
export default function CountUp({ to }: { to: number }) {
  return <span>{to}</span>
}
