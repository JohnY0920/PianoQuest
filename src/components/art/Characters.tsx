import type { ReactNode } from 'react'
import type { BuddyId } from '@/data/worlds'

const INK = '#4a2a3d'

type Mood = 'smile' | 'open' | 'cat' | 'none'

function Face({ x, y, gap = 15, mood = 'smile', blush = '#ff9db0' }: { x: number; y: number; gap?: number; mood?: Mood; blush?: string }) {
  return (
    <g stroke="none">
      {[-1, 1].map((side) => (
        <g key={side} className="blink" style={{ transformOrigin: `${x + side * gap}px ${y}px` }}>
          <ellipse cx={x + side * gap} cy={y} rx="4.6" ry="5.8" fill={INK} />
          <circle cx={x + side * gap + 1.6} cy={y - 2.2} r="1.8" fill="#fff" />
          <circle cx={x + side * gap - 1.4} cy={y + 2.2} r="0.9" fill="#fff" />
        </g>
      ))}
      <ellipse cx={x - gap - 8} cy={y + 9} rx="5.4" ry="3.4" fill={blush} opacity="0.85" />
      <ellipse cx={x + gap + 8} cy={y + 9} rx="5.4" ry="3.4" fill={blush} opacity="0.85" />
      {mood === 'smile' && <path d={`M${x - 5} ${y + 7}q5 6 10 0`} fill="none" stroke={INK} strokeWidth="3" />}
      {mood === 'open' && <path d={`M${x - 6} ${y + 6}h12q0 10-6 10t-6-10z`} fill="#e8566d" stroke={INK} strokeWidth="2.6" />}
      {mood === 'cat' && <path d={`M${x - 7} ${y + 7}q3.5 5 7 0q3.5 5 7 0`} fill="none" stroke={INK} strokeWidth="2.8" />}
    </g>
  )
}

function Frame({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label={title} fill="none" stroke={INK} strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
      {children}
    </svg>
  )
}

/** Pia, the lucky cat who hosts the game. */
export function Pia({ className }: { className?: string }) {
  return (
    <Frame title="Pia the lucky cat" className={className}>
      <path d="M106 116q22-4 18-24" stroke={INK} strokeWidth="13" />
      <path d="M106 116q22-4 18-24" stroke="#fff" strokeWidth="6" />
      <path d="M44 92q-10 38 2 40h48q12-2 2-40z" fill="#3557a5" />
      <path d="M62 90l8 24 8-24" fill="#fff8ec" />
      <path d="M45 114h50" stroke="#f7c548" strokeWidth="7" />
      <path d="M44 132q4-10 14 0zM82 132q8-10 14 0z" fill="#fff" />
      <path d="M36 44l-2-28 24 14zM104 44l2-28-24 14z" fill="#fff" />
      <path d="M41 36l-1-10 9 5zM99 36l1-10-9 5z" fill="#ffb1c0" stroke="none" />
      <path d="M70 24c30 0 44 16 44 36s-16 34-44 34-44-14-44-34 14-36 44-36z" fill="#fff" />
      <path d="M84 26c18 4 28 15 30 28-14 4-28-8-30-28z" fill="#f4a24a" stroke="none" />
      <path d="M56 26c-18 4-28 15-30 28 12 2 26-8 30-28z" fill="#6d4a5b" stroke="none" />
      <path d="M70 24c30 0 44 16 44 36s-16 34-44 34-44-14-44-34 14-36 44-36z" />
      <Face x={70} y={60} gap={18} mood="cat" />
      <path d="M52 92q18 7 36 0" stroke="#e23f3f" strokeWidth="6" />
      <circle cx="70" cy="98" r="6.4" fill="#f7c548" strokeWidth="3" />
      <g className="wave" style={{ transformOrigin: '100px 92px' }}>
        <path d="M96 96q20-2 18-26 0-9 9-9t9 11q-1 30-28 36z" fill="#fff" />
        <path d="M119 66v5M125 66v5" strokeWidth="2.4" />
      </g>
      <path d="M44 100q-12 8-4 16 8 4 12-6" fill="#fff" />
    </Frame>
  )
}

function Kon({ className }: { className?: string }) {
  return (
    <Frame title="Kon the fox playing a flute" className={className}>
      <path d="M98 122c26 6 36-14 28-38-4 8-24 10-32 26z" fill="#f59a47" />
      <path d="M126 84c-4 6-10 8-16 11 6 5 14 7 18 5 1-5 0-11-2-16z" fill="#fff8ec" />
      <path d="M46 94q-8 36 4 38h40q12-2 4-38z" fill="#f59a47" />
      <path d="M58 98q-4 30 12 32 16-2 12-32z" fill="#fff8ec" stroke="none" />
      <path d="M30 50L26 10l32 20zM110 50l4-40-32 20z" fill="#f59a47" />
      <path d="M35 34l-2-14 13 9zM105 34l2-14-13 9z" fill="#6d3b3b" stroke="none" />
      <path d="M70 26c28 0 46 18 46 36 0 20-24 34-46 34S24 82 24 62c0-18 18-36 46-36z" fill="#f59a47" />
      <path d="M26 66c12-6 34-4 44 12 10-16 32-18 44-12-2 18-24 30-44 30S28 84 26 66z" fill="#fff8ec" stroke="none" />
      <path d="M70 26c28 0 46 18 46 36 0 20-24 34-46 34S24 82 24 62c0-18 18-36 46-36z" />
      <path d="M70 34q5 7 0 13-5-6 0-13z" fill="#e8492f" stroke="none" />
      <Face x={70} y={62} gap={20} mood="none" />
      <ellipse cx="70" cy="72" rx="4" ry="3" fill={INK} stroke="none" />
      <path d="M58 86L126 74" stroke={INK} strokeWidth="11" />
      <path d="M58 86L126 74" stroke="#a9713f" strokeWidth="5" />
      <path d="M66 84.500l4-.7M110 77l4-.7" stroke="#e8492f" strokeWidth="6" strokeLinecap="butt" />
      <circle cx="84" cy="90" r="7" fill="#f59a47" />
      <circle cx="102" cy="87" r="7" fill="#f59a47" />
    </Frame>
  )
}

function Tako({ className }: { className?: string }) {
  return (
    <Frame title="Tako the octopus playing a shamisen" className={className}>
      <path d="M30 88c-14 8-22 24-12 32 8 5 14-3 12-9 4 14 10 21 19 19 7-2 8-9 7-13 4 13 24 13 28 0-1 4 0 11 7 13 9 2 15-5 19-19-2 6 4 14 12 9 10-8 2-24-12-32z" fill="#f2686f" />
      <path d="M70 18c34 0 48 24 48 44 0 22-18 36-48 36S22 84 22 62c0-20 14-44 48-44z" fill="#f2686f" />
      <ellipse cx="46" cy="34" rx="9" ry="5" transform="rotate(-32 46 34)" fill="#ffb3b0" stroke="none" />
      <path d="M26 48q44-22 88 0" stroke={INK} strokeWidth="13" />
      <path d="M26 48q44-22 88 0" stroke="#fff" strokeWidth="6.500" />
      <path d="M40 41l5 6M58 36l4 7M78 36l4 7M96 40l4 6" stroke="#3f7fc4" strokeWidth="3" />
      <path d="M113 48l14-10M113 48l15 3" stroke={INK} strokeWidth="9" />
      <path d="M113 48l14-10M113 48l15 3" stroke="#fff" strokeWidth="3.600" />
      <Face x={70} y={65} gap={19} mood="none" blush="#ffc0bd" />
      <ellipse cx="70" cy="75" rx="7.500" ry="6" fill="#ffb3b0" strokeWidth="3" />
      <ellipse cx="70" cy="75" rx="2.600" ry="2" fill={INK} stroke="none" />
      <path d="M52 112L112 84" stroke={INK} strokeWidth="9" />
      <path d="M52 112L112 84" stroke="#8a5434" strokeWidth="3.600" />
      <rect x="34" y="98" width="28" height="26" rx="6" transform="rotate(-25 48 111)" fill="#fff3dc" />
      <path d="M44 114l66-31" stroke={INK} strokeWidth="1.500" />
      <path d="M22 100c6 12 16 14 26 10" stroke={INK} strokeWidth="12" />
      <path d="M22 100c6 12 16 14 26 10" stroke="#f2686f" strokeWidth="5.500" />
      <path d="M118 100c4-10 0-16-10-16" stroke={INK} strokeWidth="12" />
      <path d="M118 100c4-10 0-16-10-16" stroke="#f2686f" strokeWidth="5.500" />
    </Frame>
  )
}

function Mochi({ className }: { className?: string }) {
  const bars = ['#f2686f', '#f7a94b', '#f7d354', '#8dbb4b', '#4fb3c4', '#a78be8']
  return (
    <Frame title="Mochi the rice cake playing a xylophone" className={className}>
      <path d="M70 30c38 0 56 30 56 56 0 24-18 34-56 34S14 110 14 86c0-26 18-56 56-56z" fill="#fff4f6" />
      <path d="M18 98c4 18 24 22 52 22s48-4 52-22c-10 10-30 13-52 13S28 108 18 98z" fill="#ffd3de" stroke="none" />
      <path d="M70 30c38 0 56 30 56 56 0 24-18 34-56 34S14 110 14 86c0-26 18-56 56-56z" />
      <path d="M52 28c-2-14 8-20 18-20s20 6 18 20c-2 10-12 16-18 16s-16-6-18-16z" fill="#ef4b5f" />
      <path d="M62 26v1M70 32v1M78 26v1M70 21v1" stroke="#ffe7a0" strokeWidth="3" />
      <path d="M54 14q8 6 16-2 8 8 16 2-4-9-16-9t-16 9z" fill="#7fb95a" />
      <Face x={70} y={68} gap={21} mood="open" />
      <path d="M24 134l10-30h72l10 30z" fill="#b87a48" />
      {bars.map((color, i) => (
        <rect key={color} x={31 + i * 13.5} y={101 + i * 1.6} width="10.500" height={32 - i * 3.2} rx="3.500" fill={color} strokeWidth="2.600" />
      ))}
      <g className="tap-left" style={{ transformOrigin: '20px 90px' }}>
        <path d="M20 90l24 14" strokeWidth="4" />
        <circle cx="46" cy="105" r="5.500" fill="#f7c548" strokeWidth="3" />
        <circle cx="20" cy="89" r="7" fill="#fff4f6" />
      </g>
      <g className="tap-right" style={{ transformOrigin: '120px 90px' }}>
        <path d="M120 90l-24 14" strokeWidth="4" />
        <circle cx="94" cy="105" r="5.500" fill="#f7c548" strokeWidth="3" />
        <circle cx="120" cy="89" r="7" fill="#fff4f6" />
      </g>
    </Frame>
  )
}

function Doron({ className }: { className?: string }) {
  return (
    <Frame title="Doron the dragon playing a taiko drum" className={className}>
      <path d="M26 80q-24-12-20-34 10 2 14 8 2-8 10-10 6 10 8 24zM114 80q24-12 20-34-10 2-14 8-2-8-10-10-6 10-8 24z" fill="#ffc65c" />
      <path d="M34 88q-10 40 6 44h60q16-4 6-44z" fill="#4fae8a" />
      <path d="M44 26L34 6q14 0 20 14zM96 26l10-20q-14 0-20 14z" fill="#ffe39a" />
      <path d="M70 20c30 0 46 17 46 38s-20 38-46 38-46-17-46-38 16-38 46-38z" fill="#4fae8a" />
      <path d="M58 22l12-14 12 14zM60 20q10 6 20 0" fill="#f2784b" />
      <path d="M42 72c4-12 18-14 28-14s24 2 28 14c2 14-14 22-28 22s-30-8-28-22z" fill="#d8f2c9" stroke="none" />
      <circle cx="63" cy="69" r="2" fill={INK} stroke="none" />
      <circle cx="77" cy="69" r="2" fill={INK} stroke="none" />
      <Face x={70} y={53} gap={21} mood="none" />
      <path d="M58 77q12 10 24 0" strokeWidth="3" />
      <path d="M62 80l3 5 3-3.600z" fill="#fff" strokeWidth="2" />
      <path d="M28 104h84v20q-4 12-42 12t-42-12z" fill="#d8402f" />
      <ellipse cx="70" cy="105" rx="42" ry="11" fill="#fff3dc" />
      <path d="M34 118v1M46 123v1M58 125.500v1M82 125.500v1M94 123v1M106 118v1" stroke="#ffd873" strokeWidth="5" />
      <g className="tap-left" style={{ transformOrigin: '24px 88px' }}>
        <path d="M24 88l30 14" stroke={INK} strokeWidth="9" />
        <path d="M24 88l30 14" stroke="#f0cf9a" strokeWidth="4" />
        <circle cx="26" cy="88" r="8" fill="#4fae8a" />
      </g>
      <g className="tap-right" style={{ transformOrigin: '116px 88px' }}>
        <path d="M116 88l-30 14" stroke={INK} strokeWidth="9" />
        <path d="M116 88l-30 14" stroke="#f0cf9a" strokeWidth="4" />
        <circle cx="114" cy="88" r="8" fill="#4fae8a" />
      </g>
    </Frame>
  )
}

function Tsuki({ className }: { className?: string }) {
  return (
    <Frame title="Tsuki the moon rabbit playing a koto" className={className}>
      <path d="M44 96q-10 34 2 36h48q12-2 2-36z" fill="#7d6fc9" />
      <path d="M60 94l10 16 10-16" fill="#fff" />
      <path d="M48 42C30 26 30 2 42 3c12 0 20 20 20 34zM92 42c18-16 18-40 6-39-12 0-20 20-20 34z" fill="#fbf7ff" />
      <path d="M49 32c-8-10-9-20-6-21 5 0 10 12 11 20zM91 32c8-10 9-20 6-21-5 0-10 12-11 20z" fill="#ffc3d4" stroke="none" />
      <path d="M70 32c28 0 44 15 44 33s-18 33-44 33-44-15-44-33 16-33 44-33z" fill="#fbf7ff" />
      <path d="M76 38a10 10 0 1 0 6 13 8 8 0 0 1-6-13z" fill="#f7c548" stroke="none" transform="translate(-2 -3)" />
      <Face x={70} y={67} gap={19} mood="cat" />
      <path d="M8 118l108-14 16 10-106 18z" fill="#b87a48" />
      <path d="M26 132v5M128 115v6" strokeWidth="5" />
      <path d="M14 119l106-13M18 123l106-14M23 127l104-15" stroke="#fff3dc" strokeWidth="1.600" />
      <path d="M44 113l4 11M66 110l4 11M88 107l4 11" stroke="#f7c548" strokeWidth="3" />
      <g className="tap-left" style={{ transformOrigin: '44px 98px' }}>
        <path d="M42 98q-2 10 8 12 10 0 8-8" fill="#fbf7ff" />
      </g>
      <g className="tap-right" style={{ transformOrigin: '96px 96px' }}>
        <path d="M82 98q-2 8 6 10 10 0 10-10" fill="#fbf7ff" />
      </g>
    </Frame>
  )
}

function Critter({ title, body, ear, className }: { title: string; body: string; ear: string; className?: string }) {
  return (
    <Frame title={title} className={className}>
      <path d="M46 96q-8 32 2 34h44q10-2 2-34z" fill={body} />
      <path d="M38 48L28 16l28 16zM102 48l10-32-28 16z" fill={ear} />
      <path d="M70 28c28 0 44 16 44 36s-18 34-44 34-44-14-44-34 16-36 44-36z" fill={body} />
      <Face x={70} y={62} gap={18} />
    </Frame>
  )
}

const BUDDY_ART: Record<BuddyId, (props: { className?: string }) => ReactNode> = {
  kon: Kon, tako: Tako, mochi: Mochi, doron: Doron, tsuki: Tsuki,
  suzu: (props) => <Critter title="Suzu the tanuki" body="#c4a484" ear="#8a6239" {...props} />,
  cho: (props) => <Critter title="Cho the butterfly" body="#ffb3d0" ear="#f7819f" {...props} />,
  yuki: (props) => <Critter title="Yuki the snow bunny" body="#f4f7ff" ear="#d5e4ff" {...props} />,
  hana: (props) => <Critter title="Hana the sparrow" body="#f0c27a" ear="#e0894a" {...props} />,
  hoshi: (props) => <Critter title="Hoshi the star child" body="#ffe08a" ear="#f0c14a" {...props} />,
  mimi: (props) => <Critter title="Mimi the kitten" body="#ffd0e0" ear="#f7819f" {...props} />,
}

/** Momo, the cute chat buddy who tells you what to play. */
export function Momo({ className }: { className?: string }) {
  return (
    <Frame title="Momo the piano buddy" className={className}>
      <path d="M48 108q-10 28 6 30h32q16-2 6-30z" fill="#ffd6e8" />
      <path d="M34 52L22 14l34 22zM106 52l12-38-34 22z" fill="#ffb7d0" />
      <path d="M40 40l-4-12 14 8zM100 40l4-12-14 8z" fill="#ff8fb0" stroke="none" />
      <path d="M70 28c32 0 48 18 48 40s-20 38-48 38-48-16-48-38 16-40 48-40z" fill="#fff4f8" />
      <Face x={70} y={64} gap={18} mood="cat" blush="#ff9db8" />
      <path d="M58 86q12 8 24 0" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M70 18c-8-12-22-8-20 4 8-2 14 2 20 8 6-6 12-10 20-8 2-12-12-16-20-4z" fill="#f7819f" />
      <circle cx="70" cy="24" r="4.5" fill="#ffe08a" />
      <path d="M28 78q-8 2-4 10M112 78q8 2 4 10" stroke="#ffb7d0" strokeWidth="5" />
    </Frame>
  )
}

export function BuddyArt({ id, className }: { id: BuddyId; className?: string }) {
  const Art = BUDDY_ART[id]
  return <Art className={className} />
}
