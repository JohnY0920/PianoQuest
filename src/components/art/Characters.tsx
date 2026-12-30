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

function Kumo({ className }: { className?: string }) {
  return (
    <Frame title="Kumo the cloud puff playing a koto" className={className}>
      <path d="M28 78c-8-18 8-34 24-28 4-18 28-22 38-6 16-8 34 6 28 22 14 4 16 24 2 30H34c-16-2-18-16-6-18z" fill="#eef4ff" />
      <Face x={70} y={72} gap={16} mood="smile" />
      <path d="M18 112h104l-8 14H28z" fill="#b87a48" />
      <path d="M28 116h86M32 122h78" stroke="#fff3dc" strokeWidth="1.6" />
    </Frame>
  )
}

function Pan({ className }: { className?: string }) {
  return (
    <Frame title="Pan the panda playing a flute" className={className}>
      <circle cx="38" cy="40" r="14" fill="#3a2a33" />
      <circle cx="102" cy="40" r="14" fill="#3a2a33" />
      <path d="M70 28c30 0 44 16 44 36s-16 36-44 36-44-16-44-36 14-36 44-36z" fill="#fff" />
      <ellipse cx="50" cy="64" rx="12" ry="14" fill="#3a2a33" stroke="none" />
      <ellipse cx="90" cy="64" rx="12" ry="14" fill="#3a2a33" stroke="none" />
      <Face x={70} y={64} gap={18} mood="smile" />
      <path d="M48 100q-6 28 4 30h36q10-2 4-30z" fill="#fff" />
      <path d="M46 108h48" stroke="#3a2a33" strokeWidth="8" />
      <path d="M52 92h40" stroke="#6fbf73" strokeWidth="6" />
    </Frame>
  )
}

function Hotaru({ className }: { className?: string }) {
  return (
    <Frame title="Hotaru the firefly playing a shamisen" className={className}>
      <ellipse cx="42" cy="70" rx="22" ry="14" fill="#fff6c8" transform="rotate(-24 42 70)" />
      <ellipse cx="98" cy="70" rx="22" ry="14" fill="#fff6c8" transform="rotate(24 98 70)" />
      <path d="M70 36c22 0 32 14 32 32s-12 34-32 34-32-16-32-34 10-32 32-32z" fill="#ffe08a" />
      <circle cx="70" cy="108" r="12" fill="#f7c548" />
      <Face x={70} y={64} gap={14} mood="cat" />
      <path d="M58 28q12-16 24 0" stroke="#ff8a4c" strokeWidth="4" />
    </Frame>
  )
}

function Penpen({ className }: { className?: string }) {
  return (
    <Frame title="Penpen the penguin playing a xylophone" className={className}>
      <path d="M70 24c28 0 40 20 40 46 0 30-16 48-40 48s-40-18-40-48c0-26 12-46 40-46z" fill="#3d4d73" />
      <ellipse cx="70" cy="78" rx="24" ry="30" fill="#fff" stroke="none" />
      <Face x={70} y={58} gap={14} mood="smile" />
      <path d="M62 70h16l-8 8z" fill="#f0a14a" />
      <path d="M34 108q-12 8-4 16M106 108q12 8 4 16" />
      <path d="M40 124h60" stroke="#8eb7e8" strokeWidth="6" />
    </Frame>
  )
}

function Kingyo({ className }: { className?: string }) {
  return (
    <Frame title="Kingyo the goldfish playing a drum" className={className}>
      <path d="M28 70c-16-18-8-36 8-28 4 16-2 24-8 28zM28 70c-16 18-8 36 8 28" fill="#ffb15a" />
      <ellipse cx="78" cy="70" rx="40" ry="30" fill="#ff9a3c" />
      <path d="M70 42c8 10 8 22 0 30" fill="#ffd08a" stroke="none" />
      <Face x={86} y={66} gap={12} mood="smile" />
      <path d="M48 112h52v14H48z" fill="#e8492f" />
      <ellipse cx="74" cy="112" rx="26" ry="7" fill="#fff3dc" />
    </Frame>
  )
}

function Tsuru({ className }: { className?: string }) {
  return (
    <Frame title="Tsuru the crane playing a koto" className={className}>
      <path d="M70 78c-28 8-40 28-28 40 18-8 28-18 28-28 0 10 10 20 28 28 12-12 0-32-28-40z" fill="#fff" />
      <path d="M70 30c16 0 24 12 24 24s-10 22-24 22-24-10-24-22 8-24 24-24z" fill="#fff" />
      <path d="M70 22l6 12h-12z" fill="#e8492f" />
      <path d="M88 52h22l-8 6" />
      <Face x={68} y={50} gap={10} mood="smile" />
      <path d="M24 112h92l-6 12H32z" fill="#b87a48" />
    </Frame>
  )
}

function Poko({ className }: { className?: string }) {
  return (
    <Frame title="Poko the puppy playing a xylophone" className={className}>
      <path d="M40 48c-16 4-22 22-12 34 8-8 14-16 16-26zM100 48c16 4 22 22 12 34-8-8-14-16-16-26z" fill="#c9854a" />
      <path d="M70 30c28 0 42 16 42 36s-16 36-42 36-42-16-42-36 14-36 42-36z" fill="#f0c27a" />
      <ellipse cx="70" cy="78" rx="16" ry="12" fill="#fff4e4" stroke="none" />
      <Face x={70} y={60} gap={16} mood="open" />
      <ellipse cx="70" cy="74" rx="5" ry="4" fill={INK} stroke="none" />
      <path d="M104 96q18 8 10 22" />
      <path d="M36 118h68" stroke="#f7819f" strokeWidth="6" />
    </Frame>
  )
}

const BUDDY_ART: Record<BuddyId, (props: { className?: string }) => ReactNode> = {
  kon: Kon, tako: Tako, mochi: Mochi, doron: Doron, tsuki: Kumo,
  suzu: Pan, cho: Hotaru, yuki: Penpen, hana: Kingyo, hoshi: Tsuru, mimi: Poko,
}

/** Momo, a cute piano who tells you what to play. */
export function Momo({ className }: { className?: string }) {
  return (
    <Frame title="Momo the piano" className={className}>
      <path d="M28 118v12M112 118v12" strokeWidth="6" />
      <path d="M22 78h96v40H22z" fill="#f7819f" />
      <path d="M22 42h96v36H22z" fill="#ffd0e0" />
      <path d="M30 28h80v14H30z" fill="#f7819f" />
      <path d="M70 16c-7-10-18-6-16 3 6-1 11 2 16 7 5-5 10-8 16-7 2-9-9-13-16-3z" fill="#ffe08a" />
      <circle cx="70" cy="22" r="3.6" fill="#f7c548" />
      <Face x={70} y={58} gap={16} mood="smile" blush="#ff9db8" />
      <path d="M30 86h80v24H30z" fill="#fff8ec" />
      <path d="M46 86v16M62 86v16M78 86v16M94 86v16" />
      <path d="M40 86h8v10h-8zM56 86h8v10h-8zM80 86h8v10h-8zM96 86h8v10h-8z" fill={INK} stroke="none" />
    </Frame>
  )
}

export function BuddyArt({ id, className }: { id: BuddyId; className?: string }) {
  const Art = BUDDY_ART[id]
  return <Art className={className} />
}
