import { memo, useId, type ReactNode } from 'react'
import type { WorldId } from '@/data/worlds'

/*
 * Every scene is drawn on an 800 square and anchored to the bottom middle, so
 * the landmark stays in view whether the frame is a tall phone or a wide banner.
 */

function Tree({ x, y, scale = 1, tint = '#ffb7cb' }: { x: number; y: number; scale?: number; tint?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-9 0q6-50-4-90h26q-10 40-2 90z" fill="#8a5a4a" />
      <g fill={tint}>
        <circle cx="-44" cy="-104" r="42" /><circle cx="44" cy="-104" r="42" /><circle cx="0" cy="-140" r="54" /><circle cx="0" cy="-96" r="46" />
      </g>
      <g fill="#fff" opacity="0.5">
        <circle cx="-22" cy="-158" r="13" /><circle cx="-54" cy="-120" r="9" /><circle cx="30" cy="-126" r="8" />
      </g>
    </g>
  )
}

function Torii({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#e2503a">
      <path d="M-74 0l8-150h18l-4 150zM74 0l-8-150h-18l4 150z" />
      <rect x="-88" y="-118" width="176" height="15" rx="3" />
      <path d="M-116-172q116 22 232 0l-8 28q-108 16-216 0z" />
      <path d="M-120-184q120 24 240 0l3 13q-123 22-246 0z" fill="#4a3346" />
      <rect x="-9" y="-146" width="18" height="30" fill="#f7c548" />
    </g>
  )
}

function Forest() {
  return (
    <>
      <circle cx="400" cy="330" r="150" fill="#ff8f86" opacity="0.75" />
      <path d="M0 560q140-130 290-40t250-30 260 40v270H0z" fill="#f9c6cf" />
      <path d="M0 620q160-90 330-30t470-40v250H0z" fill="#b9d79a" />
      <Tree x={90} y={650} scale={1.15} tint="#ffc9d8" />
      <Tree x={715} y={640} scale={1.2} tint="#ffc9d8" />
      <Torii x={400} y={672} scale={1.15} />
      <path d="M0 690q200-60 400-26t400-10v150H0z" fill="#93c47a" />
      <path d="M372 664h56l60 140H312z" fill="#f6e6c8" />
      <Tree x={215} y={735} scale={1.05} />
      <Tree x={592} y={738} scale={1.1} />
      <g fill="#fff" opacity="0.9">
        {[60, 160, 300, 500, 660, 760].map((x, i) => <circle key={x} cx={x} cy={752 + (i % 3) * 14} r="6" />)}
      </g>
    </>
  )
}

function Ocean() {
  const waves = useId()
  return (
    <>
      <defs>
        <pattern id={waves} width="80" height="40" patternUnits="userSpaceOnUse">
          {[[40, 40], [0, 20], [80, 20], [40, 0]].reverse().map(([x, y]) => (
            <g key={`${x}${y}`} stroke="#fff" strokeWidth="3">
              <circle cx={x} cy={y + 20} r="38" fill="#2b93ad" /><circle cx={x} cy={y + 20} r="26" fill="#4fb8c8" /><circle cx={x} cy={y + 20} r="13" fill="#8bdad9" />
            </g>
          ))}
        </pattern>
      </defs>
      <g fill="#fff" opacity="0.16">
        <path d="M150 0h90L120 800H-60zM380 0h60l-20 800H290zM600 0h110l130 800H690z" />
      </g>
      <g transform="translate(400 672)">
        <path d="M-170 0v-90h340V0z" fill="#fff3e0" />
        <path d="M-130 0v-90h26V0zM-60 0v-90h26V0zM34 0v-90h26V0zM104 0v-90h26V0z" fill="#e2503a" />
        <path d="M-26 0v-56q26-22 52 0V0z" fill="#4a3346" />
        <path d="M-226-84q56-10 86-54h280q30 44 86 54-226 18-452 0z" fill="#25808f" />
        <path d="M-92-138v-52H92v52z" fill="#fff3e0" />
        <path d="M-150-184q44-8 70-48H80q26 40 70 48-150 14-300 0z" fill="#25808f" />
        <circle cy="-244" r="14" fill="#f7c548" />
        <circle cx="-226" cy="-88" r="9" fill="#f7c548" /><circle cx="226" cy="-88" r="9" fill="#f7c548" />
      </g>
      <g strokeLinecap="round" strokeWidth="20" fill="none">
        <path d="M110 740v-110M110 700q-46-10-42-62M110 676q44-12 38-60" stroke="#ff8a80" />
        <path d="M690 740v-120M690 700q46-10 42-66M690 670q-42-12-36-54" stroke="#ffb35c" />
      </g>
      <g>
        <path d="M190 420q34-30 68 0l24-18v36l-24-18q-34 30-68 0z" fill="#ffd257" /><circle cx="208" cy="416" r="5" fill="#4a2a3d" />
        <path d="M610 350q-30-26-60 0l-22-16v32l22-16q30 26 60 0z" fill="#ff9fb4" /><circle cx="594" cy="346" r="4.500" fill="#4a2a3d" />
      </g>
      <rect y="690" width="800" height="110" fill={`url(#${waves})`} />
    </>
  )
}

function Dango({ x, y, tilt = 0, scale = 1 }: { x: number; y: number; tilt?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`}>
      <rect x="-6" y="-250" width="12" height="260" rx="6" fill="#d8a869" />
      <circle cy="-90" r="42" fill="#a9cc72" /><circle cy="-162" r="42" fill="#fffaf0" /><circle cy="-234" r="42" fill="#ffb1c6" />
      <g fill="#fff" opacity="0.65"><circle cx="-15" cy="-106" r="7" /><circle cx="-15" cy="-250" r="7" /></g>
    </g>
  )
}

function Candy() {
  return (
    <>
      <g fill="#fff" opacity="0.8">
        <path d="M70 250q10-46 60-40 22-40 68-16 52-10 50 44 20 34-24 36H96q-40-2-26-24z" />
        <path d="M560 180q10-40 52-34 20-34 60-14 46-8 44 38 16 30-22 32H582q-36-2-22-22z" />
      </g>
      <path d="M190 610q60-240 210-240t210 240z" fill="#9cc25c" />
      <path d="M266 462q50-92 134-92t134 92q-28 30-52 2-30 40-62 4-34 44-66 2-32 34-88-8z" fill="#fff7e6" />
      <path d="M0 640q190-100 400-46t400-10v220H0z" fill="#ffd8a8" />
      <Dango x={120} y={716} tilt={-9} />
      <Dango x={690} y={712} tilt={9} />
      <g transform="translate(400 712)">
        <path d="M-116 0q-14-74 116-74T116 0z" fill="#c98447" /><path d="M-122-2q122 34 244 0l-8 18q-114 26-228 0z" fill="#6b3b34" />
        <path d="M-116 16q14 56 116 56t116-56q-116 24-232 0z" fill="#d99655" />
        <path d="M-52-46q52-20 104 0" stroke="#e8b578" strokeWidth="10" fill="none" strokeLinecap="round" />
      </g>
      <path d="M0 736q200-44 400-12t400-14v96H0z" fill="#ffb9c9" />
      <g>
        {[['#fff', 60, 764], ['#f7d354', 190, 752], ['#9bd3e0', 300, 776], ['#c4b2f0', 520, 774], ['#fff', 620, 754], ['#a9cc72', 744, 766]].map(([color, x, y]) => (
          <path key={x} transform={`translate(${x} ${y})`} fill={String(color)} d="M0-15l5 8 10-3-3 10 8 5-8 5 3 10-10-3-5 8-5-8-10 3 3-10-8-5 8-5-3-10 10 3z" />
        ))}
      </g>
    </>
  )
}

function Lantern({ x, y, color = '#ef4d3c' }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0-14v14" stroke="#4a3346" strokeWidth="4" />
      <rect x="-14" y="-2" width="28" height="9" rx="3" fill="#4a3346" /><rect x="-14" y="55" width="28" height="9" rx="3" fill="#4a3346" />
      <ellipse cy="31" rx="29" ry="28" fill={color} /><path d="M-27 22h54M-28 34h56M-23 46h46" stroke="#fff" strokeWidth="2.500" opacity="0.45" />
    </g>
  )
}

function Firework({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={color} strokeWidth="6" strokeLinecap="round">
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 ${-r * 0.4}V${-r}`} transform={`rotate(${i * 30})`} />)}
    </g>
  )
}

function Volcano() {
  return (
    <>
      <Firework x={150} y={330} r={84} color="#ffd873" />
      <Firework x={660} y={290} r={96} color="#ff9fb4" />
      <Firework x={520} y={170} r={54} color="#a8e6e0" />
      <path d="M-20 690Q250 580 336 372h128Q550 580 820 690z" fill="#5b5fa6" />
      <path d="M336 372h128q32 74 76 134-34 26-64-14-30 50-74 4-46 46-78-4-28 40-66 14 46-60 78-134z" fill="#fff" />
      <path d="M336 372q64-26 128 0-8 22-30 16-8 40-26 6-20 26-34-4-28 6-38-18z" fill="#ff7a3d" />
      <g fill="#ffd9c2" opacity="0.75"><circle cx="392" cy="322" r="26" /><circle cx="424" cy="284" r="34" /><circle cx="388" cy="236" r="42" /></g>
      <path d="M0 680q200-60 400-24t400-16v164H0z" fill="#3f3a72" />
      <path d="M-10 540q200 92 410 40t410-52" stroke="#4a3346" strokeWidth="5" fill="none" />
      <Lantern x={70} y={582} /><Lantern x={190} y={612} color="#ffb83d" /><Lantern x={610} y={584} color="#ffb83d" /><Lantern x={730} y={558} />
      <g transform="translate(400 752)">
        <rect x="-108" y="-52" width="216" height="84" fill="#8a4b3c" /><path d="M-128-90h256l-18 46h-220z" fill="#fff" />
        <path d="M-128-90h42l-6 46h-36zM-44-90H0v46h-42zM44-90h42l12 46H46z" fill="#e8492f" />
        <circle cy="-6" r="24" fill="#fff3dc" stroke="#e8492f" strokeWidth="8" />
      </g>
      <path d="M0 768q200-20 400-4t400-6v50H0z" fill="#2f2b5c" />
    </>
  )
}

function Space() {
  return (
    <>
      <g fill="#fff">
        {[[80, 120, 4], [190, 260, 3], [120, 420, 5], [300, 90, 4], [560, 110, 3], [700, 200, 5], [740, 380, 3], [640, 60, 4], [40, 560, 3], [760, 540, 4], [470, 60, 3]].map(([x, y, r], i) => (
          <circle key={x} cx={x} cy={y} r={r} className="twinkle" style={{ animationDelay: `${i * -0.7}s` }} />
        ))}
      </g>
      <circle cx="400" cy="400" r="214" fill="#ffe9a3" opacity="0.18" />
      <circle cx="400" cy="400" r="178" fill="#ffe08a" />
      <g fill="#f3c463" opacity="0.75">
        <path d="M352 470q-18-54 22-76-22-50-8-72 20 4 24 58 10-3 18 0 6-52 26-56 12 24-12 74 26 20 12 72z" />
        <path d="M456 476v-54h52v54q-26 10-52 0z" />
      </g>
      <g fill="#b7a6ee">
        <path d="M-20 470h190q26 0 26 24t-26 24h70q26 0 26 24t-26 24H-20z" opacity="0.55" />
        <path d="M820 400H640q-26 0-26 22t26 22h-64q-26 0-26 22t26 22h244z" opacity="0.45" />
      </g>
      <path d="M0 690q210-80 400-30t400-20v164H0z" fill="#4a3f8f" />
      <g stroke="#f0d9a8" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M120 760q-10-110 26-168M160 764q6-100 54-142M84 764q-20-90-10-150" />
        <path d="M690 760q10-110-26-168M646 764q-6-100-50-142M726 764q20-90 10-150" />
      </g>
      <g transform="translate(400 700)">
        <path d="M-70 26h140l-16 50H-54z" fill="#c98b57" /><rect x="-92" y="12" width="184" height="18" rx="4" fill="#e0a873" />
        <g fill="#fffaf0" stroke="#e6d9f2" strokeWidth="3"><circle cx="-46" cy="-10" r="24" /><circle cy="-10" r="24" /><circle cx="46" cy="-10" r="24" /><circle cx="-23" cy="-48" r="24" /><circle cx="23" cy="-48" r="24" /><circle cy="-86" r="24" /></g>
      </g>
      <path d="M0 766q200-26 400-6t400-8v52H0z" fill="#352c70" />
    </>
  )
}

function Hills({ ground, hill }: { ground: string; hill: string }) {
  return (
    <>
      <circle cx="400" cy="280" r="90" fill="#fff6c8" opacity="0.8" />
      <path d="M0 560q160-90 320-20t480-30v290H0z" fill={hill} />
      <path d="M0 680q200-40 400-10t400-16v150H0z" fill={ground} />
    </>
  )
}

const SCENES: Record<WorldId, { sky: [string, string]; Scene: () => ReactNode }> = {
  forest: { sky: ['#ffe3e3', '#fff3dc'], Scene: Forest },
  ocean: { sky: ['#bff0ea', '#46aebf'], Scene: Ocean },
  candy: { sky: ['#ffe0ea', '#fff1cf'], Scene: Candy },
  volcano: { sky: ['#4b3f86', '#f28a6a'], Scene: Volcano },
  space: { sky: ['#231d57', '#5a4aa8'], Scene: Space },
  bamboo: { sky: ['#e7f6d8', '#b7dd8a'], Scene: () => <Hills ground="#6fbf73" hill="#d7efb0" /> },
  lantern: { sky: ['#3b2a55', '#ff9a62'], Scene: () => <Hills ground="#6a3d55" hill="#c46a62" /> },
  snow: { sky: ['#e7f1ff', '#c5daf5'], Scene: () => <Hills ground="#f4f7ff" hill="#d5e4f5" /> },
  firework: { sky: ['#24183f', '#5a3d8a'], Scene: () => <Hills ground="#2c2158" hill="#3d2d72" /> },
  star: { sky: ['#1d1848', '#4a3f8f'], Scene: () => <Hills ground="#2a2460" hill="#3a3278" /> },
  pop: { sky: ['#ffe0f0', '#ffd0a8'], Scene: () => <Hills ground="#f7819f" hill="#ffd0e0" /> },
}

export const Scenery = memo(function Scenery({ world, className }: { world: WorldId; className?: string }) {
  const sky = useId()
  const { sky: [top, bottom], Scene } = SCENES[world]
  return (
    <svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={sky} x2="0" y2="1">
          <stop stopColor={top} /><stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill={`url(#${sky})`} />
      <Scene />
    </svg>
  )
})
