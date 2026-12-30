import { worldById, type WorldId } from '@/data/worlds'

const INK = '#4a2a3d'

/** The monster waiting at the end of a world, drawn in that world's colour. */
export function Monster({ world, className }: { world: WorldId; className?: string }) {
  const color = world === 'pop' ? '#f7819f' : worldById(world).color
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Monster" fill="none" stroke={INK} strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M38 46L24 14l28 18zM102 46l14-32-28 18z" fill={color} />
      <path d="M70 28c32 0 50 20 50 46 0 28-20 46-50 46S20 102 20 74c0-26 18-46 50-46z" fill={color} />
      <ellipse cx="52" cy="68" rx="8" ry="10" fill="#fff" />
      <ellipse cx="88" cy="68" rx="8" ry="10" fill="#fff" />
      <circle cx="54" cy="70" r="4" fill={INK} stroke="none" />
      <circle cx="90" cy="70" r="4" fill={INK} stroke="none" />
      <path d="M48 92h44q-4 16-22 16t-22-16z" fill="#fff" />
      <path d="M58 92v8M70 92v10M82 92v8" />
      <path d="M34 108q-16 8-8 20M106 108q16 8 8 20" />
    </svg>
  )
}
