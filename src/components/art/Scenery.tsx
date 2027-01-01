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

function TeaBush({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="8" rx="78" ry="28" fill="#2f6b34" />
      <ellipse cx="-28" cy="-10" rx="36" ry="26" fill="#3f8a42" />
      <ellipse cx="26" cy="-14" rx="40" ry="28" fill="#4c9a4a" />
      <ellipse cy="-22" rx="34" ry="24" fill="#63b35a" />
      <g fill="#d7f0a8" opacity="0.7">
        <ellipse cx="-18" cy="-28" rx="8" ry="4" /><ellipse cx="16" cy="-20" rx="7" ry="3.5" />
      </g>
    </g>
  )
}

function TeaGarden() {
  return (
    <>
      <circle cx="400" cy="250" r="92" fill="#fff4b8" />
      <g fill="#fff" opacity="0.75">
        <path d="M70 210q12-40 58-34 20-34 62-12 46-8 42 36 16 28-22 30H96q-36-2-26-20z" />
        <path d="M560 170q10-34 50-28 18-30 54-10 40-6 38 32 14 24-20 26H580q-32-2-20-20z" />
      </g>
      <path d="M0 500q160-70 340-16t460-20v340H0z" fill="#c5e39a" />
      <path d="M0 610q180-50 380-12t420-16v230H0z" fill="#7fb35c" />
      <TeaBush x={150} y={620} scale={1.05} />
      <TeaBush x={650} y={628} scale={1.1} />
      <TeaBush x={250} y={700} scale={0.85} />
      <TeaBush x={560} y={708} scale={0.9} />
      <g transform="translate(400 690)">
        <path d="M-150 40h300v28H-150z" fill="#d8c4a0" />
        <path d="M-118 40v-92h236v92z" fill="#f7f1e4" />
        <path d="M-150-52h300l-28-46H-122z" fill="#c45c3e" />
        <path d="M-168-92h336l-10 18H-158z" fill="#8a3d32" />
        <rect x="-28" y="-8" width="56" height="48" rx="4" fill="#6b3b34" />
        <rect x="-96" y="-28" width="36" height="32" rx="3" fill="#8ec9e0" />
        <rect x="60" y="-28" width="36" height="32" rx="3" fill="#8ec9e0" />
        <path d="M-8-70h16v18H-8z" fill="#f7c548" />
      </g>
      <g transform="translate(250 742)">
        <rect x="-10" y="-70" width="20" height="70" fill="#b7b1a4" />
        <path d="M-28-70h56l-8-16h-40z" fill="#9a9488" />
        <rect x="-22" y="-108" width="44" height="38" rx="4" fill="#cfc8ba" />
        <path d="M-30-108h60l-8-14h-44z" fill="#8d877c" />
        <rect x="-8" y="-98" width="16" height="16" fill="#ffe7a3" />
      </g>
      <g transform="translate(548 748)">
        <ellipse cy="8" rx="28" ry="10" fill="#e8d7b0" />
        <path d="M-16-8h32v16q-16 10-32 0z" fill="#f4efe2" />
        <path d="M16-2q16 2 14 12" stroke="#f4efe2" strokeWidth="5" fill="none" />
        <path d="M-6-22q6-16 0-28M8-20q6-14 0-26" stroke="#fff" strokeWidth="4" fill="none" opacity="0.8" />
      </g>
      <path d="M360 760q40-18 80 0v40h-80z" fill="#efe2c4" />
      <path d="M0 768q200-24 400-6t400-10v56H0z" fill="#5f9448" />
    </>
  )
}

function Bamboo({ x, y, h, lean = 0 }: { x: number; y: number; h: number; lean?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${lean})`}>
      <path d={`M0 0V${-h}`} stroke="#2f7a38" strokeWidth="16" strokeLinecap="round" />
      <path d={`M0 0V${-h}`} stroke="#8fd46a" strokeWidth="6" strokeLinecap="round" />
      {Array.from({ length: Math.floor(h / 46) }, (_, i) => (
        <path key={i} d={`M-8 ${-28 - i * 46}h16`} stroke="#246330" strokeWidth="3" />
      ))}
      <ellipse cx="22" cy={-h + 18} rx="26" ry="10" fill="#5cb85a" transform={`rotate(-28 22 ${-h + 18})`} />
      <ellipse cx="-20" cy={-h + 36} rx="24" ry="9" fill="#7dcc62" transform={`rotate(24 -20 ${-h + 36})`} />
    </g>
  )
}

function PandaHill() {
  return (
    <>
      <circle cx="400" cy="230" r="84" fill="#fff6c8" />
      <path d="M0 470q150-90 320-20t280-40 200 30v360H0z" fill="#e4f6c4" />
      <path d="M0 600q180-60 360-16t440-20v250H0z" fill="#8fd18a" />
      <Bamboo x={250} y={760} h={340} lean={-4} />
      <Bamboo x={310} y={770} h={400} lean={3} />
      <Bamboo x={490} y={768} h={380} lean={-2} />
      <Bamboo x={552} y={760} h={330} lean={5} />
      <Bamboo x={400} y={790} h={280} lean={1} />
      <path d="M0 700q200-36 400-8t400-12v130H0z" fill="#5eae62" />
      <g transform="translate(400 742)">
        <ellipse cy="18" rx="54" ry="16" fill="#3f7a3a" opacity="0.35" />
        <ellipse cy="0" rx="46" ry="34" fill="#fff" />
        <circle cx="-28" cy="-28" r="14" fill="#2c2428" />
        <circle cx="28" cy="-28" r="14" fill="#2c2428" />
        <ellipse cx="-16" cy="-4" rx="12" ry="14" fill="#2c2428" />
        <ellipse cx="16" cy="-4" rx="12" ry="14" fill="#2c2428" />
        <circle cx="-16" cy="-2" r="3.5" fill="#fff" />
        <circle cx="16" cy="-2" r="3.5" fill="#fff" />
        <ellipse cy="12" rx="7" ry="5" fill="#2c2428" />
        <path d="M-8 20q8 8 16 0" stroke="#2c2428" strokeWidth="3" fill="none" />
        <ellipse cx="-34" cy="16" rx="12" ry="8" fill="#2c2428" />
        <ellipse cx="34" cy="16" rx="12" ry="8" fill="#2c2428" />
      </g>
      <g fill="#f4e7a8">
        <circle cx="180" cy="730" r="7" /><circle cx="620" cy="724" r="6" /><circle cx="300" cy="756" r="5" />
      </g>
    </>
  )
}

function Koi({ x, y, flip = false, color = '#f28a4a' }: { x: number; y: number; flip?: boolean; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-34 0q-18-16-8-28 10 8 16 18" fill={color} />
      <ellipse rx="32" ry="14" fill={color} />
      <path d="M-6-10q10 8 0 18" fill="#fff" />
      <circle cx="18" cy="-3" r="3" fill="#4a2a3d" />
      <path d="M8 8q10 10 22 2" fill={color} />
    </g>
  )
}

function KoiPond() {
  return (
    <>
      <circle cx="400" cy="230" r="80" fill="#fff3c4" />
      <g fill="#fff" opacity="0.7">
        <path d="M80 190q10-32 48-26 16-28 50-10 38-6 34 30 12 22-18 24H104q-30-2-24-18z" />
      </g>
      <path d="M0 500q170-60 350-10t450-16v330H0z" fill="#9fd0a4" />
      <path d="M0 620q190-40 400-8t400-14v210H0z" fill="#6eae78" />
      <ellipse cx="400" cy="700" rx="250" ry="86" fill="#2f8fb8" />
      <ellipse cx="400" cy="700" rx="210" ry="64" fill="#6ec4de" />
      <ellipse cx="400" cy="700" rx="150" ry="40" fill="#8fd6ea" opacity="0.7" />
      <g fill="#7dba6a">
        <ellipse cx="300" cy="690" rx="28" ry="12" /><ellipse cx="500" cy="716" rx="24" ry="10" /><ellipse cx="430" cy="668" rx="18" ry="8" />
      </g>
      <circle cx="300" cy="686" r="6" fill="#ffd0e0" /><circle cx="500" cy="712" r="5" fill="#ffe08a" />
      <Koi x={340} y={704} />
      <Koi x={470} y={722} flip color="#fff6ea" />
      <Koi x={410} y={678} color="#f2b14a" />
      <g transform="translate(400 640)">
        <path d="M-150 18q150-46 300 0" stroke="#8a5434" strokeWidth="14" fill="none" />
        <path d="M-150 18q150-46 300 0" stroke="#d8a869" strokeWidth="6" fill="none" />
        <path d="M-120 8v36M-60-4v42M0-10v46M60-4v42M120 8v36" stroke="#6b3b34" strokeWidth="6" />
      </g>
      <g fill="#cfc4b0">
        <ellipse cx="180" cy="742" rx="28" ry="14" /><ellipse cx="620" cy="748" rx="32" ry="16" /><ellipse cx="230" cy="768" rx="18" ry="10" />
      </g>
      <path d="M0 770q200-16 400-4t400-8v50H0z" fill="#4e9460" />
    </>
  )
}

function Rice({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#c9a227" strokeWidth="4" strokeLinecap="round">
      <path d="M0 0v-70" /><path d="M-16 0v-54" /><path d="M16 0v-58" />
      <path d="M0-70q-10-16-4-28M0-70q12-14 6-28M-16-54q-8-12-2-22M16-58q8-12 2-22" fill="none" />
      <ellipse cx="0" cy="-96" rx="7" ry="12" fill="#f2d36b" stroke="none" />
      <ellipse cx="-16" cy="-76" rx="6" ry="10" fill="#e7c14a" stroke="none" />
      <ellipse cx="16" cy="-80" rx="6" ry="10" fill="#f6de86" stroke="none" />
    </g>
  )
}

function RiceField() {
  return (
    <>
      <circle cx="400" cy="220" r="80" fill="#fff3b0" />
      <path d="M0 430q160-70 340-16t460-20v410H0z" fill="#e7f0b0" />
      <path d="M40 560L220 360l90 120 80-90 200 170z" fill="#b7c98a" />
      <path d="M0 600q180-40 380-8t420-12v230H0z" fill="#d4b44a" />
      <path d="M0 640h800v28H0z" fill="#8ec4d8" opacity="0.85" />
      <path d="M0 700h800v24H0z" fill="#7eb6d0" opacity="0.8" />
      <Rice x={180} y={690} scale={1.15} />
      <Rice x={280} y={710} />
      <Rice x={520} y={700} scale={1.1} />
      <Rice x={630} y={720} />
      <g transform="translate(400 730)">
        <path d="M-8 0v-120" stroke="#8a5a4a" strokeWidth="8" />
        <path d="M-46-78h92" stroke="#8a5a4a" strokeWidth="8" />
        <circle cy="-128" r="22" fill="#f2d36b" />
        <path d="M-28-150h56l-8 16h-40z" fill="#c45c3e" />
        <path d="M-18-96h36v28h-36z" fill="#f4efe2" />
      </g>
      <path d="M0 768q200-16 400-4t400-8v52H0z" fill="#c9a227" />
    </>
  )
}

function OnsenVillage() {
  return (
    <>
      <circle cx="180" cy="210" r="70" fill="#fff6d8" />
      <path d="M0 430q160-80 340-20t260-30 200 40v380H0z" fill="#d7e8f4" />
      <path d="M80 520L220 340l90 120 70-80 180 140z" fill="#9bb7cc" />
      <path d="M0 600q190-40 390-8t410-14v230H0z" fill="#b7d4e6" />
      <g transform="translate(250 640)">
        <rect x="-70" y="-20" width="140" height="78" fill="#f4efe6" />
        <path d="M-88-20h176l-18-36H-70z" fill="#5d7f9c" />
        <path d="M-100-52h200l-8 14h-184z" fill="#3f5d78" />
        <rect x="-16" y="10" width="32" height="48" fill="#6b3b34" />
        <rect x="-54" y="0" width="24" height="22" fill="#8ec9e0" />
        <rect x="30" y="0" width="24" height="22" fill="#8ec9e0" />
      </g>
      <g transform="translate(545 652)">
        <rect x="-62" y="-10" width="124" height="68" fill="#f4efe6" />
        <path d="M-78-10h156l-16-32H-62z" fill="#5d7f9c" />
        <rect x="-14" y="16" width="28" height="42" fill="#6b3b34" />
      </g>
      <g transform="translate(400 742)">
        <ellipse rx="120" ry="36" fill="#6a8aaa" />
        <ellipse rx="100" ry="26" fill="#7ec8e3" />
        <ellipse rx="70" ry="16" fill="#b7e6f4" />
        <path d="M-70-8h18v22h-18zM52-8h18v22H52z" fill="#d8c4a0" />
      </g>
      <g fill="#fff" opacity="0.78">
        <ellipse cx="360" cy="680" rx="26" ry="16" /><ellipse cx="400" cy="656" rx="34" ry="20" /><ellipse cx="444" cy="678" rx="24" ry="14" />
        <ellipse cx="300" cy="620" rx="18" ry="12" /><ellipse cx="520" cy="628" rx="20" ry="12" />
      </g>
      <Lantern x={150} y={700} color="#ef4d3c" />
      <Lantern x={650} y={704} color="#ffb83d" />
      <path d="M0 772q200-14 400-2t400-6v44H0z" fill="#6a9bb8" />
    </>
  )
}

function StarFestival() {
  return (
    <>
      <g fill="#fff6d0">
        <circle cx="120" cy="120" r="3" /><circle cx="220" cy="80" r="2.5" /><circle cx="640" cy="100" r="3" /><circle cx="700" cy="180" r="2" /><circle cx="80" cy="240" r="2" /><circle cx="520" cy="70" r="2.5" />
      </g>
      <circle cx="560" cy="180" r="46" fill="#fff4c4" />
      <path d="M0 520q180-50 380-10t420-16v320H0z" fill="#3d4f9a" />
      <path d="M0 640q190-30 390-6t410-10v190H0z" fill="#2c3b78" />
      <g stroke="#6fbf73" strokeWidth="10" strokeLinecap="round">
        <path d="M250 760V360" /><path d="M400 770V320" /><path d="M550 760V350" />
      </g>
      <g>
        <path d="M250 400h28v46h-28z" fill="#ff9db8" /><path d="M292 430h26v42h-26z" fill="#ffe08a" />
        <path d="M400 360h30v50h-30z" fill="#a8d8ff" /><path d="M444 400h26v44h-26z" fill="#ffb1c0" />
        <path d="M550 390h28v48h-28z" fill="#fff3b0" /><path d="M590 430h24v40h-24z" fill="#c9b6ff" />
      </g>
      <Lantern x={160} y={680} color="#ffb83d" />
      <Lantern x={640} y={684} color="#ff9db8" />
      <path d="M0 770q200-12 400-2t400-6v46H0z" fill="#243266" />
    </>
  )
}

function EighthPair({ x, y, color, scale = 1 }: { x: number; y: number; color: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={color} stroke="#4a2a3d" strokeWidth="5" strokeLinecap="round">
      <ellipse cx="0" cy="0" rx="16" ry="12" />
      <ellipse cx="52" cy="-8" rx="16" ry="12" />
      <path d="M14 -4v-58M66 -12v-58" fill="none" />
      <path d="M14 -62h52v14H14z" stroke="none" />
    </g>
  )
}

function Bell({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -46v16" stroke="#4a2a3d" strokeWidth="6" />
      <path d="M-28 8q0-46 28-46t28 46q8 10-8 16h-40q-16-6-8-16z" fill={color} stroke="#4a2a3d" strokeWidth="5" />
      <circle cy="28" r="7" fill="#f7c548" stroke="#4a2a3d" strokeWidth="4" />
    </g>
  )
}

function Drum({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy="18" rx="54" ry="18" fill="#c9854a" stroke="#4a2a3d" strokeWidth="5" />
      <path d="M-54 18v-36q0-22 54-22t54 22v36" fill={color} stroke="#4a2a3d" strokeWidth="5" />
      <ellipse cy="-18" rx="54" ry="18" fill="#fff8ec" stroke="#4a2a3d" strokeWidth="5" />
    </g>
  )
}

function Flute({ x, y, rotate = -18 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x="-70" y="-8" width="140" height="16" rx="8" fill="#f0d2a0" stroke="#4a2a3d" strokeWidth="5" />
      <circle cx="-28" cy="0" r="3.5" fill="#4a2a3d" />
      <circle cx="-8" cy="0" r="3.5" fill="#4a2a3d" />
      <circle cx="12" cy="0" r="3.5" fill="#4a2a3d" />
      <circle cx="32" cy="0" r="3.5" fill="#4a2a3d" />
    </g>
  )
}

function Piano({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-90 20h180v28h-180z" fill="#4a2a3d" />
      <path d="M-100 -10h200v36h-200z" fill="#fff8ec" stroke="#4a2a3d" strokeWidth="5" />
      <path d="M-70 -10v22M-40 -10v22M-10 -10v22M20 -10v22M50 -10v22M80 -10v22" stroke="#4a2a3d" strokeWidth="4" />
      <path d="M-78 -10h14v14h-14zM-18 -10h14v14h-14zM42 -10h14v14h-14z" fill="#4a2a3d" />
    </g>
  )
}

function NoteGarden() {
  return (
    <>
      <circle cx="620" cy="170" r="64" fill="#fff6c8" />
      <path d="M0 540q180-70 360-16t440-20v300H0z" fill="#ffd0dc" />
      <path d="M0 660q200-30 400-8t400-10v160H0z" fill="#f7819f" />
      <EighthPair x={150} y={560} color="#fff8ec" />
      <EighthPair x={560} y={540} color="#ffe08a" scale={1.15} />
      <Flute x={400} y={500} />
      <circle cx="250" cy="700" r="16" fill="#fff" />
      <circle cx="520" cy="720" r="14" fill="#ffe08a" />
    </>
  )
}

function BellLane() {
  return (
    <>
      <circle cx="160" cy="160" r="54" fill="#fff6c8" />
      <path d="M0 560h800v240H0z" fill="#8ed4de" />
      <path d="M250 800L340 500h120l90 300z" fill="#fff8ec" />
      <Bell x={180} y={470} color="#3fb4c4" />
      <Bell x={400} y={430} color="#f7c548" />
      <Bell x={620} y={470} color="#3fb4c4" />
      <EighthPair x={300} y={640} color="#fff8ec" scale={0.9} />
    </>
  )
}

function DrumHall() {
  return (
    <>
      <path d="M0 0h800v800H0z" fill="#ffe7a8" opacity="0.35" />
      <path d="M80 300h640v360H80z" fill="#f6d48a" />
      <path d="M80 300h640v40H80z" fill="#e0a84a" />
      <Drum x={250} y={560} color="#f5b52e" />
      <Drum x={520} y={580} color="#e8a020" />
      <EighthPair x={360} y={470} color="#fff8ec" />
    </>
  )
}

function FluteHill() {
  return (
    <>
      <circle cx="640" cy="160" r="56" fill="#fff6c8" />
      <path d="M0 520q180-90 360-20t440-30v330H0z" fill="#b7dd8a" />
      <path d="M0 660q200-40 400-10t400-16v170H0z" fill="#8dbb4b" />
      <Flute x={280} y={500} rotate={-24} />
      <Flute x={520} y={540} rotate={16} />
      <EighthPair x={160} y={600} color="#fff8ec" />
      <EighthPair x={600} y={620} color="#ffe08a" scale={0.85} />
    </>
  )
}

function NoteBridge() {
  return (
    <>
      <circle cx="400" cy="170" r="60" fill="#fff6c8" />
      <path d="M0 620q200-30 400-8t400-12v200H0z" fill="#8ed4de" />
      <path d="M80 560q320-160 640 0" fill="none" stroke="#e38ab0" strokeWidth="28" />
      <path d="M120 620v80M680 620v80" stroke="#c46a90" strokeWidth="18" />
      <EighthPair x={250} y={500} color="#fff8ec" />
      <EighthPair x={500} y={490} color="#ffe08a" />
      <Bell x={400} y={430} color="#3fb4c4" />
    </>
  )
}

function NoteStage() {
  return (
    <>
      <circle cx="640" cy="150" r="50" fill="#fff6c8" />
      <path d="M0 640h800v160H0z" fill="#d4b44a" />
      <path d="M90 640V470h620v170z" fill="#f6d48a" />
      <path d="M60 470h680v28H60z" fill="#e0a84a" />
      <Drum x={280} y={560} color="#f5b52e" />
      <Flute x={520} y={540} />
      <EighthPair x={390} y={500} color="#fff8ec" scale={0.9} />
    </>
  )
}

function NoteTower() {
  return (
    <>
      <circle cx="180" cy="160" r="54" fill="#fff6c8" />
      <path d="M0 680h800v120H0z" fill="#f0a06a" />
      <path d="M300 680V340h200v340z" fill="#ffe0c8" stroke="#4a2a3d" strokeWidth="6" />
      <path d="M280 340h240l-30-50H310z" fill="#f0a06a" stroke="#4a2a3d" strokeWidth="6" />
      <rect x="360" y="400" width="80" height="70" rx="8" fill="#fff8ec" stroke="#4a2a3d" strokeWidth="5" />
      <EighthPair x={330} y={560} color="#f0a06a" scale={0.8} />
      <Drum x={180} y={640} color="#f5b52e" />
      <Flute x={620} y={620} />
    </>
  )
}

function NotePath() {
  return (
    <>
      <circle cx="620" cy="160" r="54" fill="#fff6c8" />
      <path d="M0 540q200-50 400-10t400-16v290H0z" fill="#b7e0c8" />
      <path d="M180 800Q300 560 400 520q100 40 220 280z" fill="#fff8ec" />
      <Bell x={220} y={500} color="#3fb4c4" />
      <Flute x={560} y={500} rotate={20} />
      <EighthPair x={360} y={640} color="#6fbf9a" />
    </>
  )
}

function KeySquare() {
  return (
    <>
      <circle cx="400" cy="160" r="58" fill="#fff6c8" />
      <path d="M0 600h800v200H0z" fill="#e7c8f4" />
      <path d="M120 600h560v40H120z" fill="#c47ad4" />
      <Piano x={400} y={560} />
      <EighthPair x={160} y={520} color="#fff8ec" />
      <EighthPair x={600} y={510} color="#ffe08a" />
      <Bell x={250} y={470} color="#3fb4c4" />
      <Drum x={560} y={500} color="#f5b52e" />
    </>
  )
}

function ConcertStage() {
  return (
    <>
      <path d="M0 0h800v800H0z" fill="#2a3168" opacity="0.15" />
      <circle cx="400" cy="180" r="70" fill="#fff6c8" />
      <path d="M0 640h800v160H0z" fill="#6d7fe0" />
      <path d="M70 640V430h660v210z" fill="#4a569e" />
      <Piano x={400} y={560} />
      <EighthPair x={180} y={500} color="#fff8ec" />
      <EighthPair x={580} y={490} color="#ffe08a" />
      <path d="M120 430h560" stroke="#f7c548" strokeWidth="10" />
    </>
  )
}

function GreatWall() {
  return (
    <>
      <circle cx="620" cy="180" r="64" fill="#fff6c8" />
      <path d="M0 520q160-80 340-20t460-30v330H0z" fill="#d7b57a" />
      <path d="M0 610h800v190H0z" fill="#b8894e" />
      <path d="M40 470h720v70H40z" fill="#c4a46a" />
      <path d="M40 470h720" stroke="#8a6232" strokeWidth="8" />
      <path d="M120 400h70v140h-70zM360 360h80v180h-80zM610 400h70v140h-70z" fill="#e7c48a" />
      <path d="M132 430h46M372 400h56M622 430h46" stroke="#8a6232" strokeWidth="8" />
    </>
  )
}

function Palace() {
  return (
    <>
      <circle cx="400" cy="220" r="70" fill="#fff6c8" />
      <path d="M0 620h800v180H0z" fill="#e7b089" />
      <path d="M180 620V430h440v190z" fill="#e23f3f" />
      <path d="M150 430q250-90 500 0l-20 36q-230-70-460 0z" fill="#f7c548" />
      <path d="M250 620V500h80v120zM470 620V500h80v120z" fill="#7a2430" />
      <path d="M360 620V470h80v150z" fill="#ffe08a" />
    </>
  )
}

function LiRiver() {
  return (
    <>
      <circle cx="180" cy="170" r="58" fill="#fff6c8" />
      <path d="M80 620L180 280l90 340zM300 620L430 220l120 400zM560 620L680 300l90 320z" fill="#6fbf9a" />
      <path d="M0 640q200-40 400-10t400-16v190H0z" fill="#3aa0c8" />
      <path d="M0 720q220-20 420 0t380-8v90H0z" fill="#2b7f9a" />
    </>
  )
}

function TeaMountain() {
  return (
    <>
      <circle cx="640" cy="170" r="56" fill="#fff6c8" />
      <path d="M0 500q180-70 360-16t440-24v340H0z" fill="#8dcc7a" />
      <path d="M0 580q200-30 400-8t400-12v80H0z" fill="#6fbf73" />
      <path d="M0 660q200-24 400-6t400-10v70H0z" fill="#4f9a58" />
      <path d="M0 740h800v60H0z" fill="#3d7d48" />
    </>
  )
}

function MoonGate() {
  return (
    <>
      <circle cx="400" cy="250" r="120" fill="#fff6c8" />
      <path d="M0 640q200-40 400-8t400-14v190H0z" fill="#d4b44a" />
      <circle cx="400" cy="470" r="150" fill="#fff8ec" />
      <circle cx="400" cy="470" r="108" fill="#f0d878" />
      <path d="M250 640V500h40v140zM510 640V500h40v140z" fill="#c4a46a" />
    </>
  )
}

function LanternStreet() {
  return (
    <>
      <circle cx="640" cy="150" r="48" fill="#fff6c8" />
      <path d="M0 640h800v160H0z" fill="#5a3358" />
      <path d="M80 300h40v340H80zM680 300h40v340h-40z" fill="#7a2430" />
      <path d="M120 340h560" stroke="#f7c548" strokeWidth="8" />
      {[180, 300, 420, 540].map((x) => (
        <g key={x}>
          <path d={`M${x} 340v36`} stroke="#f7c548" strokeWidth="6" />
          <ellipse cx={x} cy="410" rx="34" ry="42" fill="#e8492f" />
          <path d={`M${x} 452v18`} stroke="#f7c548" strokeWidth="6" />
        </g>
      ))}
    </>
  )
}

function DragonBoat() {
  return (
    <>
      <circle cx="160" cy="160" r="54" fill="#fff6c8" />
      <path d="M0 560q180-40 380-8t420-12v260H0z" fill="#2fa8b8" />
      <path d="M90 620q160-40 340-8t280 10v50q-180 30-340 8T90 660z" fill="#e23f3f" />
      <path d="M90 620q-30-50 20-70 20 30 8 62" fill="#f7c548" />
      <circle cx="128" cy="568" r="8" fill="#4a2a3d" />
      <path d="M250 600v-70M340 592v-78M430 590v-74" stroke="#fff8ec" strokeWidth="8" />
    </>
  )
}

function SilkRoad() {
  return (
    <>
      <circle cx="620" cy="180" r="70" fill="#fff1b0" />
      <path d="M0 560q180-50 380-10t420-16v270H0z" fill="#e0a05a" />
      <path d="M0 680q220-24 430-4t370-8v140H0z" fill="#c9854a" />
      <path d="M180 640q40-70 90-20 20-50 70-10" fill="#f0d2a0" />
    </>
  )
}

function TempleHill() {
  return (
    <>
      <circle cx="400" cy="180" r="60" fill="#fff6c8" />
      <path d="M0 560L400 300l400 260v240H0z" fill="#8d7ab8" />
      <path d="M300 560V430h200v130z" fill="#e23f3f" />
      <path d="M270 430q130-50 260 0l-16 28q-114-36-228 0z" fill="#f7c548" />
      <path d="M385 500h30v60h-30z" fill="#ffe08a" />
      <circle cx="400" cy="390" r="22" fill="#f7c548" />
    </>
  )
}

function MoonFestival() {
  return (
    <>
      <circle cx="400" cy="230" r="110" fill="#fff6c8" />
      <path d="M0 600q200-50 400-12t400-16v230H0z" fill="#3d4f9a" />
      <path d="M0 700h800v100H0z" fill="#2a376e" />
      {[160, 320, 480, 640].map((x) => (
        <g key={x}>
          <path d={`M${x} 430v40`} stroke="#f7c548" strokeWidth="6" />
          <ellipse cx={x} cy="500" rx="28" ry="36" fill="#e8492f" />
        </g>
      ))}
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
  space: { sky: ['#e7f6d4', '#f7f1d2'], Scene: TeaGarden },
  bamboo: { sky: ['#e7f6d8', '#b7dd8a'], Scene: PandaHill },
  lantern: { sky: ['#d7f1fb', '#8ec9e0'], Scene: KoiPond },
  snow: { sky: ['#fff4c8', '#f0d878'], Scene: RiceField },
  firework: { sky: ['#e7f3fb', '#c5dff0'], Scene: OnsenVillage },
  star: { sky: ['#1c2758', '#3d4f9a'], Scene: StarFestival },
  notea: { sky: ['#ffe3ea', '#ffd0dc'], Scene: NoteGarden },
  notes: { sky: ['#d7f6fb', '#b7e7ef'], Scene: BellLane },
  noted: { sky: ['#fff3cc', '#ffe08a'], Scene: DrumHall },
  notef: { sky: ['#e7f6d4', '#cfe9a8'], Scene: FluteHill },
  notas: { sky: ['#ffe0f0', '#d7f6fb'], Scene: NoteBridge },
  notdf: { sky: ['#fff3cc', '#e7f6d4'], Scene: NoteStage },
  notad: { sky: ['#ffe3ea', '#fff3cc'], Scene: NoteTower },
  notesf: { sky: ['#d7f6fb', '#e7f6d4'], Scene: NotePath },
  fourkeys: { sky: ['#f3e0ff', '#ffe0f0'], Scene: KeySquare },
  concert: { sky: ['#e4e8ff', '#c9d0ff'], Scene: ConcertStage },
  wall: { sky: ['#ffe7c2', '#f0d2a0'], Scene: GreatWall },
  palace: { sky: ['#ffe0d6', '#f7c1b0'], Scene: Palace },
  li: { sky: ['#d7f1fb', '#8ec9e0'], Scene: LiRiver },
  tea: { sky: ['#e7f6d4', '#b7dd8a'], Scene: TeaMountain },
  moongate: { sky: ['#fff4c8', '#f0d878'], Scene: MoonGate },
  lanternst: { sky: ['#3a2458', '#7a3a62'], Scene: LanternStreet },
  dragonboat: { sky: ['#bff0ea', '#46aebf'], Scene: DragonBoat },
  silk: { sky: ['#ffe7b0', '#f0c878'], Scene: SilkRoad },
  temple: { sky: ['#e4dcff', '#c9b8f0'], Scene: TempleHill },
  moonfest: { sky: ['#1c2758', '#3d4f9a'], Scene: MoonFestival },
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
