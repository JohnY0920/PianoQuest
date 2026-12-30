import { worldById, type WorldId } from '@/data/worlds'

const INK = '#4a2a3d'

/** The monster waiting at the end of a world, drawn as a lantern in that world's colour. */
export function Monster({ world, className }: { world: WorldId; className?: string }) {
  const color = world === 'pop' ? '#f7819f' : worldById(world).color
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Monster" fill="none" stroke={INK} strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="70" cy="78" rx="52" ry="48" fill={color} opacity="0.22" stroke="none" />
      <path d="M70 8v10" />
      <path d="M58 16h24l6 10H52z" fill="#f7c548" />
      <path d="M46 26h48v10H46z" fill="#ffe08a" />
      <path d="M34 40c0-6 16-10 36-10s36 4 36 10v58c0 16-14 28-36 28s-36-12-36-28z" fill={color} />
      <path d="M42 48c8 6 18 8 28 8s20-2 28-8" stroke="#fff" strokeWidth="3" opacity="0.55" />
      <path d="M48 42v62M70 40v70M92 42v62" stroke={INK} strokeWidth="2.2" opacity="0.45" />
      <path d="M38 78h64" stroke={INK} strokeWidth="2.2" opacity="0.35" />
      <ellipse cx="54" cy="70" rx="9" ry="11" fill="#fff" />
      <ellipse cx="86" cy="70" rx="9" ry="11" fill="#fff" />
      <circle cx="56" cy="72" r="4.2" fill={INK} stroke="none" />
      <circle cx="88" cy="72" r="4.2" fill={INK} stroke="none" />
      <circle cx="57.6" cy="70.2" r="1.6" fill="#fff" stroke="none" />
      <circle cx="89.6" cy="70.2" r="1.6" fill="#fff" stroke="none" />
      <ellipse cx="44" cy="82" rx="6" ry="3.4" fill="#ff9db0" stroke="none" />
      <ellipse cx="96" cy="82" rx="6" ry="3.4" fill="#ff9db0" stroke="none" />
      <path d="M58 90q12 12 24 0" />
      <path d="M62 94q8 6 16 0" fill="#e8566d" stroke="none" />
      <path d="M46 118h48v8H46z" fill="#f7c548" />
      <path d="M70 126v6" />
      <path d="M64 132h12l-2 6H66z" fill="#e8492f" />
      <path d="M28 86c-12 2-16 12-8 18 6-4 10-8 12-14" fill={color} />
      <path d="M112 86c12 2 16 12 8 18-6-4-10-8-12-14" fill={color} />
      <circle cx="22" cy="104" r="6" fill={color} />
      <circle cx="118" cy="104" r="6" fill={color} />
    </svg>
  )
}
