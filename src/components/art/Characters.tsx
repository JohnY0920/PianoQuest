import { cn } from 'cn'
import type { ReactNode } from 'react'
import type { ShopId } from '@/data/shop'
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

function Neko({ className }: { className?: string }) {
  return (
    <Frame title="Neko the tea cat ringing suzu bells" className={className}>
      <path d="M104 118q22-2 18-22" stroke={INK} strokeWidth="12" />
      <path d="M104 118q22-2 18-22" stroke="#f4a24a" strokeWidth="5" />
      <path d="M46 94q-8 34 4 38h40q12-4 4-38z" fill="#f4a24a" />
      <path d="M56 100q-2 26 14 28 16-2 14-28z" fill="#fff4e4" stroke="none" />
      <path d="M34 48L28 10l30 20zM106 48l6-38-30 20z" fill="#f4a24a" />
      <path d="M40 34l-2-12 12 8zM100 34l2-12-12 8z" fill="#ffb1c0" stroke="none" />
      <path d="M70 26c28 0 44 17 44 38s-18 34-44 34-44-13-44-34 16-38 44-38z" fill="#f4a24a" />
      <path d="M46 68c8-6 16-4 24 8 8-12 16-14 24-8-2 14-14 22-24 22s-22-8-24-22z" fill="#fff4e4" stroke="none" />
      <path d="M70 26c28 0 44 17 44 38s-18 34-44 34-44-13-44-34 16-38 44-38z" />
      <Face x={70} y={60} gap={16} mood="cat" />
      <ellipse cx="70" cy="74" rx="4" ry="3" fill={INK} stroke="none" />
      <path d="M48 92q-14 4-10 16" fill="#f4a24a" />
      <path d="M92 92q16 2 14 16" fill="#f4a24a" />
      <g className="tap-left" style={{ transformOrigin: '40px 96px' }}>
        <path d="M40 86v18" strokeWidth="3" />
        <circle cx="40" cy="112" r="10" fill="#f7c548" />
        <path d="M34 112h12" strokeWidth="2.4" />
        <circle cx="40" cy="104" r="2.2" fill={INK} stroke="none" />
      </g>
      <g className="tap-right" style={{ transformOrigin: '100px 96px' }}>
        <path d="M100 86v18" strokeWidth="3" />
        <circle cx="100" cy="112" r="10" fill="#f7c548" />
        <path d="M94 112h12" strokeWidth="2.4" />
        <circle cx="100" cy="104" r="2.2" fill={INK} stroke="none" />
      </g>
      <path d="M58 128q4-8 12 0zM78 128q6-8 12 0z" fill="#fff4e4" />
    </Frame>
  )
}

function Pan({ className }: { className?: string }) {
  return (
    <Frame title="Pan the panda playing a shakuhachi" className={className}>
      <path d="M46 96q-8 32 4 36h40q12-4 4-36z" fill="#fff" />
      <path d="M44 118h52" stroke="#2c2428" strokeWidth="10" />
      <circle cx="36" cy="40" r="16" fill="#2c2428" />
      <circle cx="104" cy="40" r="16" fill="#2c2428" />
      <circle cx="36" cy="40" r="7" fill="#5a4a52" stroke="none" />
      <circle cx="104" cy="40" r="7" fill="#5a4a52" stroke="none" />
      <path d="M70 26c30 0 46 17 46 38s-18 36-46 36-46-15-46-36 16-38 46-38z" fill="#fff" />
      <ellipse cx="50" cy="64" rx="13" ry="15" fill="#2c2428" stroke="none" />
      <ellipse cx="90" cy="64" rx="13" ry="15" fill="#2c2428" stroke="none" />
      <Face x={70} y={64} gap={18} mood="smile" blush="#ffb3c0" />
      <ellipse cx="70" cy="78" rx="5" ry="3.5" fill="#2c2428" stroke="none" />
      <path d="M28 108q-8 10 2 16 10 2 12-8" fill="#2c2428" />
      <path d="M112 100q12 8 6 18" fill="#2c2428" />
      <path d="M54 96L118 78" stroke={INK} strokeWidth="12" />
      <path d="M54 96L118 78" stroke="#c4a46a" strokeWidth="6" />
      <path d="M70 91l3-1M86 86l3-1M102 82l3-1" stroke="#6b3b34" strokeWidth="3" />
      <circle cx="48" cy="100" r="8" fill="#fff" />
      <path d="M96 70q10-18 22-8" stroke="#6fbf73" strokeWidth="5" fill="none" />
      <ellipse cx="120" cy="58" rx="10" ry="5" fill="#8fd18a" transform="rotate(-30 120 58)" />
    </Frame>
  )
}

function Koi({ className }: { className?: string }) {
  return (
    <Frame title="Koi the koi playing a biwa" className={className}>
      <path d="M28 78c-16-18-8-36 10-26 4 12-2 22-10 26z" fill="#f28a4a" />
      <path d="M30 86c-16 16-6 34 10 24-2-10-4-18-10-24z" fill="#ffb15a" />
      <path d="M70 34c28 8 46 28 42 50-4 24-24 38-46 36-26-2-42-22-38-46 4-22 20-42 42-40z" fill="#ff9a4a" />
      <path d="M78 48c12 14 12 28 2 40" fill="#fff6ea" stroke="none" />
      <path d="M96 70c16 4 22 16 14 26-10-4-16-12-14-26z" fill="#f28a4a" />
      <circle cx="92" cy="62" r="9" fill="#fff" />
      <circle cx="94" cy="63" r="4" fill={INK} stroke="none" />
      <circle cx="95.5" cy="61.5" r="1.4" fill="#fff" stroke="none" />
      <path d="M104 74q8 3 6 10" />
      <ellipse cx="78" cy="78" rx="5" ry="3" fill="#ffb3b0" stroke="none" />
      <path d="M48 108c8 16 36 18 52 4" fill="#ffb15a" />
      <path d="M62 96l46-8" stroke={INK} strokeWidth="8" />
      <path d="M62 96l46-8" stroke="#8a5434" strokeWidth="3.2" />
      <path d="M40 92c-2 18 8 30 24 28 10-2 14-12 12-24z" fill="#fff3dc" />
      <path d="M46 100h22M46 108h22M46 116h18" stroke="#c4a46a" strokeWidth="1.6" />
      <path d="M108 84c8-2 14 6 10 14" fill="#ff9a4a" />
      <path d="M36 104c-8 8-4 16 6 14" fill="#ff9a4a" />
    </Frame>
  )
}

function Suzume({ className }: { className?: string }) {
  return (
    <Frame title="Suzume the sparrow playing a kotori-bue" className={className}>
      <path d="M34 78c-8 10-4 22 8 20 2-8 0-14-8-20z" fill="#c9854a" />
      <path d="M48 98q-6 28 6 32h32q12-4 6-32z" fill="#e0a05a" />
      <path d="M58 104q-2 22 12 24 14-2 12-24z" fill="#fff4e4" stroke="none" />
      <path d="M70 30c24 0 40 16 40 34s-16 34-40 34-40-14-40-34 16-34 40-34z" fill="#e0a05a" />
      <path d="M46 62c10-8 22-6 24 6-12 4-20 2-24-6z" fill="#6b3b34" stroke="none" />
      <Face x={72} y={58} gap={14} mood="smile" />
      <path d="M98 66h18l-8 8z" fill="#f7c548" />
      <path d="M40 100q-12 8-4 16" fill="#e0a05a" />
      <path d="M86 96L124 84" stroke={INK} strokeWidth="10" />
      <path d="M86 96L124 84" stroke="#c4a46a" strokeWidth="4.5" />
      <circle cx="80" cy="100" r="7" fill="#e0a05a" />
      <path d="M54 128q4-8 12 0zM76 128q6-8 12 0z" fill="#fff4e4" />
    </Frame>
  )
}

function Tsuru({ className }: { className?: string }) {
  return (
    <Frame title="Tsuru the crane playing a koto" className={className}>
      <path d="M70 18c8 10 6 22-2 28" fill="#f4f7ff" />
      <path d="M62 16c-2-10 8-14 12-6 2 6-2 10-6 12" fill="#e23f3f" />
      <path d="M48 96q-6 30 6 34h32q12-4 6-34z" fill="#f4f7ff" />
      <path d="M70 28c22 0 36 14 36 32s-14 32-36 32-36-12-36-32 14-32 36-32z" fill="#f4f7ff" />
      <Face x={70} y={54} gap={13} mood="smile" blush="#ffc0d0" />
      <path d="M96 60h22l-8 8z" fill="#f7c548" />
      <path d="M28 108h84l-6 18H34z" fill="#b87a48" />
      <path d="M38 114h64M40 120h60" stroke="#fff3dc" strokeWidth="1.6" />
      <path d="M36 100c-8 8-4 16 6 14" fill="#f4f7ff" />
      <path d="M104 100c8 8 4 16-6 14" fill="#f4f7ff" />
    </Frame>
  )
}

function Saru({ className }: { className?: string }) {
  return (
    <Frame title="Saru the monkey striking a kane" className={className}>
      <path d="M108 112q20 8 16-12-8 4-16 2" fill="#c9854a" />
      <path d="M46 96q-8 32 4 36h40q12-4 4-36z" fill="#c9854a" />
      <path d="M56 102q-2 24 14 26 16-2 14-26z" fill="#f0d2b0" stroke="none" />
      <circle cx="32" cy="62" r="14" fill="#c9854a" />
      <circle cx="108" cy="62" r="14" fill="#c9854a" />
      <circle cx="32" cy="62" r="7" fill="#f0d2b0" stroke="none" />
      <circle cx="108" cy="62" r="7" fill="#f0d2b0" stroke="none" />
      <path d="M70 28c28 0 44 16 44 36s-16 36-44 36-44-16-44-36 16-36 44-36z" fill="#c9854a" />
      <ellipse cx="70" cy="74" rx="24" ry="18" fill="#f0d2b0" stroke="none" />
      <Face x={70} y={60} gap={14} mood="open" />
      <ellipse cx="70" cy="74" rx="4" ry="3" fill={INK} stroke="none" />
      <path d="M38 108q-12 8-4 16" fill="#c9854a" />
      <g className="tap-right" style={{ transformOrigin: '108px 96px' }}>
        <circle cx="104" cy="112" r="18" fill="#f7c548" />
        <circle cx="104" cy="112" r="8" fill="#ffe08a" />
        <path d="M104 94v-8" strokeWidth="3" />
        <path d="M86 96l14 10" stroke={INK} strokeWidth="7" />
        <path d="M86 96l14 10" stroke="#f0cf9a" strokeWidth="3" />
        <circle cx="84" cy="94" r="7" fill="#c9854a" />
      </g>
      <path d="M54 130q4-8 12 0zM76 130q6-8 12 0z" fill="#f0d2b0" />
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

function Usa({ className }: { className?: string }) {
  return (
    <Frame title="Usa the rabbit ringing suzu bells" className={className}>
      <path d="M48 42L40 4l20 28zM92 42l8-38-20 28z" fill="#f7f1ea" />
      <path d="M50 34l-4-18 12 14zM90 34l4-18-12 14z" fill="#ffb1c0" stroke="none" />
      <path d="M46 98q-8 32 4 36h40q12-4 4-36z" fill="#f7f1ea" />
      <path d="M56 104q-2 22 14 24 16-2 14-24z" fill="#fff" stroke="none" />
      <path d="M70 30c26 0 42 16 42 36s-16 34-42 34-42-14-42-34 16-36 42-36z" fill="#f7f1ea" />
      <Face x={70} y={60} gap={15} mood="smile" />
      <ellipse cx="70" cy="76" rx="4" ry="3" fill={INK} stroke="none" />
      <path d="M40 108q-12 8-4 16" fill="#f7f1ea" />
      <g className="tap-right" style={{ transformOrigin: '108px 96px' }}>
        <path d="M108 78v18" strokeWidth="3" />
        <circle cx="108" cy="108" r="14" fill="#f7c548" />
        <circle cx="108" cy="108" r="5" fill="#ffe08a" />
        <path d="M100 100h16" stroke="#fff3dc" strokeWidth="2" />
      </g>
      <path d="M54 130q4-8 12 0zM76 130q6-8 12 0z" fill="#fff" />
    </Frame>
  )
}

function Kuma({ className }: { className?: string }) {
  return (
    <Frame title="Kuma the bear playing a taiko drum" className={className}>
      <circle cx="38" cy="40" r="16" fill="#c9854a" />
      <circle cx="102" cy="40" r="16" fill="#c9854a" />
      <circle cx="38" cy="40" r="8" fill="#f0d2b0" stroke="none" />
      <circle cx="102" cy="40" r="8" fill="#f0d2b0" stroke="none" />
      <path d="M46 98q-8 32 4 36h40q12-4 4-36z" fill="#c9854a" />
      <path d="M70 32c28 0 44 16 44 36s-16 36-44 36-44-16-44-36 16-36 44-36z" fill="#c9854a" />
      <ellipse cx="70" cy="78" rx="18" ry="13" fill="#f0d2b0" stroke="none" />
      <Face x={70} y={60} gap={16} mood="open" />
      <ellipse cx="70" cy="76" rx="5" ry="3.5" fill={INK} stroke="none" />
      <ellipse cx="78" cy="118" rx="28" ry="16" fill="#c45c3e" />
      <ellipse cx="78" cy="112" rx="28" ry="12" fill="#fff3dc" />
      <path d="M54 112h48" stroke="#f7c548" strokeWidth="3" />
      <path d="M40 100l16 14" stroke={INK} strokeWidth="6" />
      <circle cx="38" cy="98" r="6" fill="#c9854a" />
    </Frame>
  )
}

function Pen({ className }: { className?: string }) {
  return (
    <Frame title="Pen the penguin playing a shamisen" className={className}>
      <path d="M28 78c-10 8-8 22 6 20 2-8 0-14-6-20z" fill="#3d4a6b" />
      <path d="M48 96q-6 32 6 36h32q12-4 6-36z" fill="#3d4a6b" />
      <path d="M70 28c26 0 40 16 40 36s-14 36-40 36-40-16-40-36 14-36 40-36z" fill="#3d4a6b" />
      <ellipse cx="70" cy="78" rx="22" ry="24" fill="#f4f7ff" stroke="none" />
      <Face x={70} y={58} gap={13} mood="smile" blush="#ffc0d0" />
      <path d="M64 70h12l-6 8z" fill="#f7c548" />
      <path d="M48 112l52-18" stroke={INK} strokeWidth="8" />
      <path d="M48 112l52-18" stroke="#8a5434" strokeWidth="3" />
      <rect x="36" y="104" width="22" height="20" rx="4" fill="#fff3dc" />
      <path d="M54 128h10M76 128h10" strokeWidth="3" />
    </Frame>
  )
}

function Hitsuji({ className }: { className?: string }) {
  return (
    <Frame title="Hitsuji the sheep playing a flute" className={className}>
      <circle cx="40" cy="48" r="16" fill="#f4efe6" />
      <circle cx="58" cy="32" r="16" fill="#f4efe6" />
      <circle cx="82" cy="32" r="16" fill="#f4efe6" />
      <circle cx="100" cy="48" r="16" fill="#f4efe6" />
      <path d="M28 58c-8 4-8 16 2 16" fill="#d8c4a0" />
      <path d="M112 58c8 4 8 16-2 16" fill="#d8c4a0" />
      <path d="M46 98q-8 32 4 36h40q12-4 4-36z" fill="#f4efe6" />
      <path d="M70 40c24 0 38 14 38 32s-14 32-38 32-38-14-38-32 14-32 38-32z" fill="#f4efe6" />
      <Face x={70} y={64} gap={14} mood="smile" />
      <ellipse cx="70" cy="80" rx="4" ry="3" fill={INK} stroke="none" />
      <path d="M52 92L124 80" stroke={INK} strokeWidth="10" />
      <path d="M52 92L124 80" stroke="#c4a46a" strokeWidth="4" />
      <circle cx="78" cy="96" r="6" fill="#f4efe6" />
      <path d="M54 130q4-8 12 0zM76 130q6-8 12 0z" fill="#d8c4a0" />
    </Frame>
  )
}

function Kero({ className }: { className?: string }) {
  return (
    <Frame title="Kero the frog playing a biwa" className={className}>
      <circle cx="42" cy="42" r="16" fill="#6fbf73" />
      <circle cx="98" cy="42" r="16" fill="#6fbf73" />
      <circle cx="42" cy="42" r="7" fill="#fff" />
      <circle cx="98" cy="42" r="7" fill="#fff" />
      <circle cx="44" cy="43" r="3.5" fill={INK} stroke="none" />
      <circle cx="100" cy="43" r="3.5" fill={INK} stroke="none" />
      <path d="M40 100q-10 30 6 34h48q16-4 6-34z" fill="#6fbf73" />
      <path d="M70 48c28 0 44 14 44 32s-16 32-44 32-44-14-44-32 16-32 44-32z" fill="#6fbf73" />
      <ellipse cx="70" cy="86" rx="20" ry="12" fill="#d7efb0" stroke="none" />
      <path d="M58 78q12 10 24 0" />
      <path d="M48 108l48-10" stroke={INK} strokeWidth="8" />
      <path d="M48 108l48-10" stroke="#8a5434" strokeWidth="3" />
      <path d="M34 100c-2 16 8 26 22 24 8-2 12-10 10-20z" fill="#fff3dc" />
      <path d="M28 118q-8 8 2 14" fill="#6fbf73" />
      <path d="M112 118q8 8-2 14" fill="#6fbf73" />
    </Frame>
  )
}

function Risu({ className }: { className?: string }) {
  return (
    <Frame title="Risu the squirrel playing a kotori-bue" className={className}>
      <path d="M108 108c22-8 28-36 10-52-6 16-18 28-28 36 8 8 12 14 18 16z" fill="#e0a05a" />
      <path d="M46 36L38 10l20 18zM94 36l8-26-20 18z" fill="#e0a05a" />
      <path d="M46 98q-8 32 4 36h40q12-4 4-36z" fill="#e0a05a" />
      <path d="M56 104q-2 22 14 24 16-2 14-24z" fill="#fff4e4" stroke="none" />
      <path d="M70 32c24 0 40 16 40 34s-16 34-40 34-40-14-40-34 16-34 40-34z" fill="#e0a05a" />
      <Face x={70} y={58} gap={14} mood="smile" />
      <ellipse cx="70" cy="74" rx="4" ry="3" fill={INK} stroke="none" />
      <path d="M86 96L124 84" stroke={INK} strokeWidth="9" />
      <path d="M86 96L124 84" stroke="#c4a46a" strokeWidth="4" />
      <circle cx="80" cy="100" r="6" fill="#e0a05a" />
      <path d="M54 130q4-8 12 0zM76 130q6-8 12 0z" fill="#fff4e4" />
    </Frame>
  )
}

function Tanu({ className }: { className?: string }) {
  return (
    <Frame title="Tanu the tanuki striking a kane" className={className}>
      <path d="M108 116c20 4 28-12 20-28-4 8-16 10-24 18z" fill="#b8845a" />
      <circle cx="40" cy="42" r="14" fill="#b8845a" />
      <circle cx="100" cy="42" r="14" fill="#b8845a" />
      <path d="M46 98q-8 32 4 36h40q12-4 4-36z" fill="#b8845a" />
      <path d="M70 32c26 0 42 16 42 36s-16 36-42 36-42-16-42-36 16-36 42-36z" fill="#b8845a" />
      <path d="M40 62c12-8 24-4 30 8-14 4-24 2-30-8zM100 62c-12-8-24-4-30 8 14 4 24 2 30-8z" fill="#6b3b34" stroke="none" />
      <Face x={70} y={60} gap={15} mood="smile" />
      <ellipse cx="70" cy="76" rx="4.5" ry="3.2" fill={INK} stroke="none" />
      <circle cx="104" cy="112" r="16" fill="#f7c548" />
      <circle cx="104" cy="112" r="7" fill="#ffe08a" />
      <path d="M86 98l14 10" stroke={INK} strokeWidth="6" />
      <circle cx="84" cy="96" r="6" fill="#b8845a" />
    </Frame>
  )
}

function Piyo({ className }: { className?: string }) {
  return (
    <Frame title="Piyo the chick playing a koto" className={className}>
      <path d="M62 28c-2-12 8-16 12-8 2 6-2 10-6 12" fill="#f0c84a" />
      <path d="M48 100q-6 28 6 32h32q12-4 6-32z" fill="#f0c84a" />
      <path d="M70 36c24 0 38 14 38 32s-14 32-38 32-38-14-38-32 14-32 38-32z" fill="#f0c84a" />
      <Face x={70} y={60} gap={13} mood="open" />
      <path d="M64 72h12l-6 8z" fill="#f7a94b" />
      <path d="M28 112h84l-6 16H34z" fill="#b87a48" />
      <path d="M38 118h64M40 124h60" stroke="#fff3dc" strokeWidth="1.6" />
      <path d="M36 104c-8 8-4 14 6 12" fill="#f0c84a" />
      <path d="M104 104c8 8 4 14-6 12" fill="#f0c84a" />
    </Frame>
  )
}

function Hamu({ className }: { className?: string }) {
  const bars = ['#f2686f', '#f7a94b', '#f7d354', '#8dbb4b', '#4fb3c4']
  return (
    <Frame title="Hamu the hamster playing a xylophone" className={className}>
      <circle cx="42" cy="44" r="13" fill="#f0b27a" />
      <circle cx="98" cy="44" r="13" fill="#f0b27a" />
      <path d="M46 98q-8 32 4 36h40q12-4 4-36z" fill="#f0b27a" />
      <path d="M70 34c26 0 42 16 42 36s-16 34-42 34-42-14-42-34 16-36 42-36z" fill="#f0b27a" />
      <ellipse cx="48" cy="78" rx="12" ry="10" fill="#fff4e4" stroke="none" />
      <ellipse cx="92" cy="78" rx="12" ry="10" fill="#fff4e4" stroke="none" />
      <Face x={70} y={58} gap={14} mood="smile" />
      <ellipse cx="70" cy="74" rx="4" ry="3" fill={INK} stroke="none" />
      <path d="M28 132l8-24h68l8 24z" fill="#b87a48" />
      {bars.map((color, i) => (
        <rect key={color} x={36 + i * 14} y={104 + i} width="10" height={26 - i * 2} rx="3" fill={color} strokeWidth="2.4" />
      ))}
    </Frame>
  )
}

function Aza({ className }: { className?: string }) {
  return (
    <Frame title="Aza the seal ringing suzu bells" className={className}>
      <path d="M28 108c-8 10 2 20 16 14" fill="#8eb4cc" />
      <path d="M112 108c8 10-2 20-16 14" fill="#8eb4cc" />
      <path d="M46 96q-10 34 8 38h32q18-4 8-38z" fill="#8eb4cc" />
      <path d="M70 30c28 0 44 16 44 36s-16 36-44 36-44-16-44-36 16-36 44-36z" fill="#8eb4cc" />
      <ellipse cx="70" cy="80" rx="18" ry="12" fill="#e7f3fb" stroke="none" />
      <Face x={70} y={58} gap={15} mood="smile" />
      <ellipse cx="70" cy="74" rx="5" ry="3.5" fill={INK} stroke="none" />
      <path d="M58 78h-10M82 78h10" strokeWidth="2" />
      <circle cx="108" cy="108" r="13" fill="#f7c548" />
      <circle cx="108" cy="108" r="5" fill="#ffe08a" />
      <path d="M96 96l8 8" strokeWidth="4" />
    </Frame>
  )
}

function Kame({ className }: { className?: string }) {
  return (
    <Frame title="Kame the turtle striking a kane" className={className}>
      <path d="M28 96c-10 6-8 18 4 16" fill="#6eae78" />
      <path d="M112 96c10 6 8 18-4 16" fill="#6eae78" />
      <ellipse cx="70" cy="100" rx="40" ry="28" fill="#6eae78" />
      <path d="M46 92h48M40 104h60M48 116h44" stroke="#3f7a52" strokeWidth="2.4" />
      <path d="M70 36c18 0 28 12 28 26s-10 24-28 24-28-10-28-24 10-26 28-26z" fill="#8fbf78" />
      <Face x={70} y={56} gap={11} mood="smile" />
      <circle cx="108" cy="118" r="14" fill="#f7c548" />
      <circle cx="108" cy="118" r="6" fill="#ffe08a" />
      <path d="M92 108l12 8" strokeWidth="5" />
    </Frame>
  )
}

function Kujira({ className }: { className?: string }) {
  return (
    <Frame title="Kujira the whale playing a shakuhachi" className={className}>
      <path d="M24 78c-12-16-4-32 12-24" fill="#4f8fb8" />
      <path d="M116 78c12-16 4-32-12-24" fill="#4f8fb8" />
      <path d="M28 88c0-28 18-48 42-48s42 20 42 48c0 26-18 42-42 42S28 114 28 88z" fill="#4f8fb8" />
      <path d="M40 100c8 14 24 20 30 20s22-6 30-20c-10 6-20 8-30 8s-20-2-30-8z" fill="#d7f1fb" stroke="none" />
      <Face x={70} y={72} gap={16} mood="smile" blush="#ffc0d0" />
      <path d="M64 28c-4-12 8-16 12-6" fill="#d7f1fb" />
      <path d="M52 108L118 92" stroke={INK} strokeWidth="10" />
      <path d="M52 108L118 92" stroke="#c4a46a" strokeWidth="4" />
      <circle cx="78" cy="104" r="6" fill="#4f8fb8" />
    </Frame>
  )
}

function Fuku({ className }: { className?: string }) {
  return (
    <Frame title="Fuku the owl playing a koto" className={className}>
      <path d="M42 40L34 12l22 20zM98 40l8-28-22 20z" fill="#8d7ab8" />
      <path d="M46 98q-8 32 4 36h40q12-4 4-36z" fill="#8d7ab8" />
      <path d="M70 32c26 0 42 16 42 36s-16 36-42 36-42-16-42-36 16-36 42-36z" fill="#8d7ab8" />
      <circle cx="54" cy="60" r="12" fill="#efe6ff" />
      <circle cx="86" cy="60" r="12" fill="#efe6ff" />
      <Face x={70} y={60} gap={16} mood="smile" />
      <path d="M64 74h12l-6 8z" fill="#f7c548" />
      <path d="M28 114h84l-6 16H34z" fill="#b87a48" />
      <path d="M38 120h64M40 126h60" stroke="#fff3dc" strokeWidth="1.6" />
    </Frame>
  )
}

function Chiku({ className }: { className?: string }) {
  const bars = ['#f2686f', '#f7a94b', '#f7d354', '#8dbb4b', '#4fb3c4']
  return (
    <Frame title="Chiku the hedgehog playing a xylophone" className={className}>
      <path d="M36 48L28 18l18 22M52 34L48 8l16 22M78 32l4-24 12 24M98 40l12-22 4 26M112 58l16-12-4 22" fill="#8a5a4a" />
      <path d="M46 100q-8 30 4 34h40q12-4 4-34z" fill="#c47a6a" />
      <path d="M70 40c24 0 40 14 40 32s-16 32-40 32-40-14-40-32 16-32 40-32z" fill="#c47a6a" />
      <ellipse cx="70" cy="80" rx="16" ry="12" fill="#f0d2b0" stroke="none" />
      <Face x={70} y={62} gap={13} mood="smile" />
      <ellipse cx="70" cy="76" rx="4" ry="3" fill={INK} stroke="none" />
      <path d="M28 132l8-24h68l8 24z" fill="#b87a48" />
      {bars.map((color, i) => (
        <rect key={color} x={36 + i * 14} y={104 + i} width="10" height={26 - i * 2} rx="3" fill={color} strokeWidth="2.4" />
      ))}
    </Frame>
  )
}

function Alto({ className }: { className?: string }) {
  return (
    <Frame title="Vivi the violin" className={className}>
      <path d="M70 18v18" strokeWidth="6" />
      <circle cx="70" cy="16" r="7" fill="#f0a06a" />
      <path d="M62 36h16v28H62z" fill="#c9854a" />
      <path d="M42 78c0-16 12-24 28-24s28 8 28 24c0 10-6 16-10 22 8 6 12 16 8 26-6 12-46 12-52 0-4-10 0-20 8-26-4-6-10-12-10-22z" fill="#e08a4a" />
      <path d="M58 78h8M74 78h8" strokeWidth="3" />
      <Face x={70} y={96} gap={12} mood="smile" />
    </Frame>
  )
}

function Rin({ className }: { className?: string }) {
  return (
    <Frame title="Rin the bell" className={className}>
      <path d="M70 22v12" />
      <path d="M40 48c0-16 14-26 30-26s30 10 30 26v36c8 8 12 16 12 22H28c0-6 4-14 12-22z" fill="#3fb4c4" />
      <Face x={70} y={62} gap={14} mood="smile" />
      <circle cx="70" cy="112" r="8" fill="#f7c548" />
      <path d="M48 40h44" stroke="#fff" strokeWidth="4" opacity="0.7" />
    </Frame>
  )
}

function Boom({ className }: { className?: string }) {
  return (
    <Frame title="Boom the drum" className={className}>
      <ellipse cx="70" cy="78" rx="42" ry="36" fill="#f5b52e" />
      <ellipse cx="70" cy="62" rx="42" ry="16" fill="#fff3dc" />
      <Face x={70} y={78} gap={14} mood="open" />
      <path d="M36 70v28M104 70v28" />
      <path d="M28 48l18 16M112 48L94 64" strokeWidth="6" />
    </Frame>
  )
}

function Pip({ className }: { className?: string }) {
  return (
    <Frame title="Pip the flute" className={className}>
      <path d="M28 86h84" stroke={INK} strokeWidth="22" />
      <path d="M28 86h84" stroke="#8dbb4b" strokeWidth="14" />
      <circle cx="52" cy="86" r="4" fill={INK} stroke="none" />
      <circle cx="70" cy="86" r="4" fill={INK} stroke="none" />
      <circle cx="88" cy="86" r="4" fill={INK} stroke="none" />
      <circle cx="70" cy="48" r="24" fill="#cfe9a8" />
      <Face x={70} y={46} gap={10} mood="smile" />
    </Frame>
  )
}

function Duet({ className }: { className?: string }) {
  return (
    <Frame title="Haru the harp" className={className}>
      <path d="M38 118V48q0-24 32-28 34 8 34 40v58z" fill="#f7c1d4" />
      <path d="M52 46v64M66 40v70M80 46v64M94 58v52" stroke="#f7c548" strokeWidth="3" />
      <Face x={70} y={86} gap={12} mood="smile" />
    </Frame>
  )
}

function Chord({ className }: { className?: string }) {
  return (
    <Frame title="Tada the trumpet" className={className}>
      <path d="M28 78h52" stroke="#f7c548" strokeWidth="16" />
      <path d="M28 78h52" stroke="#ffe08a" strokeWidth="8" />
      <path d="M78 62h18l22-16v64L96 94H78z" fill="#f5b52e" />
      <circle cx="48" cy="62" r="5" fill="#fff8ec" />
      <circle cx="62" cy="62" r="5" fill="#fff8ec" />
      <Face x={58} y={96} gap={10} mood="open" />
    </Frame>
  )
}

function Clef({ className }: { className?: string }) {
  return (
    <Frame title="Lolo the cello" className={className}>
      <path d="M70 14v16" strokeWidth="6" />
      <circle cx="70" cy="14" r="6" fill="#c9854a" />
      <path d="M62 30h16v26H62z" fill="#a86b3c" />
      <path d="M38 72c0-18 14-26 32-26s32 8 32 26c0 12-8 18-12 24 10 8 14 18 8 28-8 14-48 14-56 0-6-10-2-20 8-28-4-6-12-12-12-24z" fill="#d4894a" />
      <path d="M56 74h10M74 74h10" strokeWidth="3" />
      <Face x={70} y={98} gap={13} mood="smile" />
    </Frame>
  )
}

function Metro({ className }: { className?: string }) {
  return (
    <Frame title="Addi the accordion" className={className}>
      <path d="M24 48h22v64H24z" fill="#6fbf9a" />
      <path d="M94 48h22v64H94z" fill="#6fbf9a" />
      <path d="M46 52h48v56H46z" fill="#fff8ec" />
      <path d="M54 52v56M62 52v56M70 52v56M78 52v56M86 52v56" strokeWidth="2.4" />
      <circle cx="34" cy="68" r="4" fill="#f7c548" stroke="none" />
      <circle cx="34" cy="84" r="4" fill="#f7c548" stroke="none" />
      <circle cx="70" cy="36" r="18" fill="#d7f6e4" />
      <Face x={70} y={34} gap={8} mood="smile" />
    </Frame>
  )
}

function Scale({ className }: { className?: string }) {
  return (
    <Frame title="Gigi the guitar" className={className}>
      <path d="M78 18h16v10H78z" fill="#c9854a" />
      <path d="M82 28h8v36h-8z" fill="#e0a05a" />
      <ellipse cx="70" cy="92" rx="34" ry="30" fill="#c47ad4" />
      <circle cx="70" cy="92" r="10" fill="#fff8ec" />
      <Face x={70} y={78} gap={12} mood="smile" />
    </Frame>
  )
}

function Maestro({ className }: { className?: string }) {
  return (
    <Frame title="Forte the piano" className={className}>
      <path d="M28 118v10M112 118v10" strokeWidth="6" />
      <path d="M22 70h96v48H22z" fill="#6d7fe0" />
      <path d="M22 40h96v30H22z" fill="#c9d0ff" />
      <Face x={70} y={54} gap={14} mood="smile" />
      <path d="M30 82h80v24H30z" fill="#fff8ec" />
      <path d="M46 82v16M62 82v16M78 82v16M94 82v16" />
      <path d="M40 82h8v10h-8zM56 82h8v10h-8zM80 82h8v10h-8zM96 82h8v10h-8z" fill={INK} stroke="none" />
    </Frame>
  )
}

function Mei({ className }: { className?: string }) {
  return (
    <Frame title="Mei the red panda playing a dizi" className={className}>
      <path d="M98 118c24 8 34-16 24-36-6 10-22 12-30 26z" fill="#c45a32" />
      <path d="M46 96q-8 32 4 36h40q12-4 4-36z" fill="#d4683c" />
      <path d="M32 48L28 16l28 18zM108 48l4-32-28 18z" fill="#d4683c" />
      <path d="M70 28c28 0 44 16 44 36s-18 34-44 34-44-14-44-34 16-36 44-36z" fill="#e07a45" />
      <path d="M40 62c8-4 18-2 24 8M100 62c-8-4-18-2-24 8" fill="#fff4e4" stroke="none" />
      <Face x={70} y={62} gap={16} mood="smile" />
      <path d="M48 100L120 84" stroke="#f0d2a0" strokeWidth="7" />
      <circle cx="78" cy="94" r="1.6" fill={INK} stroke="none" />
      <circle cx="92" cy="91" r="1.6" fill={INK} stroke="none" />
    </Frame>
  )
}

function Bao({ className }: { className?: string }) {
  return (
    <Frame title="Bao the lion playing a lion drum" className={className}>
      <circle cx="70" cy="62" r="40" fill="#f0c84a" />
      <circle cx="70" cy="64" r="26" fill="#ffe0a0" />
      <Face x={70} y={62} gap={12} mood="open" />
      <path d="M42 108h56v16H42z" fill="#e23f3f" />
      <circle cx="70" cy="108" r="16" fill="#f7c548" />
      <path d="M54 108h32" />
    </Frame>
  )
}

function Yu({ className }: { className?: string }) {
  return (
    <Frame title="Yu the cormorant playing an erhu" className={className}>
      <path d="M46 100q-8 28 6 32h36q12-4 4-32z" fill="#3a4a62" />
      <path d="M70 30c26 0 40 16 40 34s-16 32-40 32-40-14-40-32 14-34 40-34z" fill="#4a5d78" />
      <path d="M96 58l28 6-26 10z" fill="#f0c84a" />
      <Face x={66} y={58} gap={12} mood="smile" />
      <path d="M88 78v40" strokeWidth="4" />
      <ellipse cx="88" cy="118" rx="10" ry="8" fill="#8a5434" />
      <path d="M78 70l28-16" strokeWidth="3" />
    </Frame>
  )
}

function Hua({ className }: { className?: string }) {
  return (
    <Frame title="Hua the goat playing a pipa" className={className}>
      <path d="M40 46q-8-28 10-30 8 12 4 26M100 46q8-28-10-30-8 12-4 26" fill="#f0e0c0" />
      <path d="M70 32c26 0 40 16 40 34s-16 32-40 32-40-14-40-32 14-34 40-34z" fill="#f7f1e4" />
      <Face x={70} y={60} gap={14} mood="smile" />
      <ellipse cx="96" cy="100" rx="16" ry="22" fill="#c9854a" />
      <path d="M96 78v-28" strokeWidth="4" />
    </Frame>
  )
}

function Yan({ className }: { className?: string }) {
  return (
    <Frame title="Yan the swallow playing a guzheng" className={className}>
      <path d="M28 78c-16-10-8-28 10-18M112 78c16-10 8-28-10-18" fill="#3a4a62" />
      <path d="M70 36c24 0 38 16 38 32s-16 30-38 30-38-14-38-30 14-32 38-32z" fill="#4a5d78" />
      <path d="M58 78q12 16 24 0" fill="#fff4e4" stroke="none" />
      <Face x={70} y={60} gap={12} mood="smile" />
      <path d="M30 112h80l-8-16H38z" fill="#c9854a" />
      <path d="M42 100h56M46 106h48" stroke="#f7c548" strokeWidth="2" />
    </Frame>
  )
}

function Mao({ className }: { className?: string }) {
  return (
    <Frame title="Mao the cat playing a suona" className={className}>
      <path d="M34 46L30 14l26 18zM106 46l4-32-26 18z" fill="#f0a06a" />
      <path d="M70 30c26 0 40 16 40 34s-16 32-40 32-40-14-40-32 14-34 40-34z" fill="#f4b183" />
      <Face x={70} y={60} gap={14} mood="cat" />
      <path d="M78 78l36-8 8 10-40 12z" fill="#f7c548" />
      <path d="M48 100q-8 28 6 32h32q12-4 4-32z" fill="#f0a06a" />
    </Frame>
  )
}

function Long({ className }: { className?: string }) {
  return (
    <Frame title="Long the little dragon playing a drum" className={className}>
      <path d="M40 48q-16-24 4-28 8 14 2 26M100 48q16-24-4-28-8 14-2 26" fill="#f7c548" />
      <path d="M70 32c28 0 42 16 42 34s-16 32-42 32-42-14-42-32 14-34 42-34z" fill="#3ec6b0" />
      <Face x={70} y={60} gap={14} mood="open" />
      <path d="M44 108h52v14H44z" fill="#e23f3f" />
      <circle cx="70" cy="108" r="14" fill="#f7c548" />
    </Frame>
  )
}

function Tuo({ className }: { className?: string }) {
  return (
    <Frame title="Tuo the camel playing a horsehead fiddle" className={className}>
      <path d="M48 70q-20-8-16-28 16 4 22 18M92 62q18-20 28-8-8 16-22 18" fill="#e0a05a" />
      <path d="M70 36c24 8 36 24 32 42-4 18-18 28-36 26-22-2-34-18-30-38 4-16 16-28 34-30z" fill="#e8b56a" />
      <Face x={68} y={62} gap={12} mood="smile" />
      <path d="M92 86v36" strokeWidth="4" />
      <circle cx="92" cy="78" r="7" fill="#8a5434" />
      <path d="M84 70l22-18" strokeWidth="3" />
    </Frame>
  )
}

function Yang({ className }: { className?: string }) {
  return (
    <Frame title="Yang the ram ringing a temple bell" className={className}>
      <path d="M36 52q-18-8-8-28 16 6 18 22M104 52q18-8 8-28-16 6-18 22" fill="#f0e0c0" />
      <path d="M70 34c26 0 40 16 40 34s-16 32-40 32-40-14-40-32 14-34 40-34z" fill="#f7f1e4" />
      <Face x={70} y={62} gap={14} mood="smile" />
      <path d="M92 78h20l6 28H86z" fill="#f7c548" />
      <path d="M102 78v-10" />
    </Frame>
  )
}

function Yue({ className }: { className?: string }) {
  return (
    <Frame title="Yue the moon rabbit playing a guqin" className={className}>
      <path d="M48 52q-6-36 8-40 8 16 4 36M92 52q6-36-8-40-8 16-4 36" fill="#fff" />
      <path d="M70 40c24 0 38 14 38 32s-16 30-38 30-38-12-38-30 14-32 38-32z" fill="#fff8ec" />
      <Face x={70} y={66} gap={13} mood="smile" />
      <path d="M28 112h84l-6-14H34z" fill="#8a5434" />
      <path d="M40 102h60" stroke="#f7c548" strokeWidth="2" />
    </Frame>
  )
}

const BUDDY_ART: Record<BuddyId, (props: { className?: string }) => ReactNode> = {
  kon: Kon, tako: Tako, mochi: Mochi, doron: Doron, tsuki: Neko,
  suzu: Pan, cho: Koi, yuki: Suzume, hana: Saru, hoshi: Tsuru, mimi: Poko,
  alto: Alto, rin: Rin, boom: Boom, pip: Pip, duet: Duet, chord: Chord, clef: Clef, metro: Metro, scale: Scale, maestro: Maestro,
  mei: Mei, bao: Bao, yu: Yu, hua: Hua, yan: Yan, mao: Mao, long: Long, tuo: Tuo, yang: Yang, yue: Yue,
  usa: Usa, kuma: Kuma, pen: Pen, hitsuji: Hitsuji, kero: Kero, risu: Risu, tanu: Tanu,
  piyo: Piyo, hamu: Hamu, aza: Aza, kame: Kame, kujira: Kujira, fuku: Fuku, chiku: Chiku,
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

export function BuddyArt({ id, className, gear }: { id: BuddyId; className?: string; gear?: ShopId }) {
  const Art = BUDDY_ART[id]
  if (!gear) return <Art className={className} />
  return (
    <span className={cn('relative inline-grid', className)}>
      <Art className="size-full" />
      <ShopMark gear={gear} />
    </span>
  )
}

function ShopMark({ gear }: { gear: ShopId }) {
  return (
    <svg viewBox="0 0 40 40" className="absolute right-0 bottom-0 size-[38%]" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="#fff8ec" stroke="#4a2a3d" strokeWidth="3" />
      {gear === 'piano' && <><rect x="8" y="14" width="24" height="14" rx="2" fill="#f7819f" stroke="#4a2a3d" strokeWidth="2" /><path d="M14 14v8M20 14v8M26 14v8" stroke="#4a2a3d" strokeWidth="2" /></>}
      {gear === 'recorder' && <><rect x="17" y="6" width="6" height="28" rx="3" fill="#f0d2a0" stroke="#4a2a3d" strokeWidth="2" /><circle cx="20" cy="16" r="1.4" fill="#4a2a3d" /><circle cx="20" cy="22" r="1.4" fill="#4a2a3d" /></>}
      {gear === 'violin' && <><ellipse cx="20" cy="24" rx="8" ry="10" fill="#c9854a" stroke="#4a2a3d" strokeWidth="2" /><path d="M20 14V6" stroke="#4a2a3d" strokeWidth="2" /></>}
      {gear === 'harp' && <><path d="M12 30V12c8-6 16-2 16 6v12" fill="none" stroke="#4a2a3d" strokeWidth="2" /><path d="M16 14v14M20 13v15M24 14v14" stroke="#f7c548" strokeWidth="1.6" /></>}
      {gear === 'guitar' && <><ellipse cx="18" cy="24" rx="8" ry="9" fill="#e0a05a" stroke="#4a2a3d" strokeWidth="2" /><path d="M24 18l8-10" stroke="#4a2a3d" strokeWidth="2" /></>}
      {gear === 'trumpet' && <><path d="M8 22h16l8-6v12l-8-6" fill="#f7c548" stroke="#4a2a3d" strokeWidth="2" /><circle cx="12" cy="22" r="3" fill="#fff8ec" stroke="#4a2a3d" strokeWidth="2" /></>}
      {gear === 'cello' && <><ellipse cx="20" cy="24" rx="7" ry="11" fill="#a8683f" stroke="#4a2a3d" strokeWidth="2" /><path d="M20 13V5" stroke="#4a2a3d" strokeWidth="2" /></>}
      {gear === 'accordion' && <><rect x="8" y="12" width="8" height="16" fill="#6d7fe0" stroke="#4a2a3d" strokeWidth="2" /><rect x="24" y="12" width="8" height="16" fill="#6d7fe0" stroke="#4a2a3d" strokeWidth="2" /><path d="M16 14h8M16 20h8M16 26h8" stroke="#4a2a3d" strokeWidth="2" /></>}
    </svg>
  )
}
