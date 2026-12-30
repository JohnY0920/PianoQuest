import { worldById, type WorldId } from '@/data/worlds'

const INK = '#4a2a3d'

/** The monster waiting at the end of a world, drawn as a lantern in that world's colour. */
export function Monster({ world, className }: { world: WorldId; className?: string }) {
  const color = world === 'pop' ? '#f7819f' : worldById(world).color
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Monster" fill="none" stroke={INK} strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M40 36h60l10 18v52c0 16-16 24-40 24s-40-8-40-24V54z" fill={color} />
      <path d="M48 28h44v12H48z" fill="#ffe08a" />
      <path d="M70 16v12" />
      <circle cx="54" cy="68" r="7" fill="#fff" />
      <circle cx="86" cy="68" r="7" fill="#fff" />
      <circle cx="56" cy="70" r="3.5" fill={INK} stroke="none" />
      <circle cx="88" cy="70" r="3.5" fill={INK} stroke="none" />
      <path d="M58 90q12 10 24 0" />
      <path d="M34 108q-14 6-8 18M106 108q14 6 8 18" />
    </svg>
  )
}
