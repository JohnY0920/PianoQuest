import { cn } from 'cn'
import { StarIcon, Volume2Icon, VolumeXIcon } from 'lucide-react'
import { memo, useState, type CSSProperties } from 'react'
import { BuddyArt, Pia } from '@/components/art/Characters'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import type { Gear } from '@/data/shop'
import type { Buddy, WorldId } from '@/data/worlds'
import { levelProgress } from '@/game/progress'
import { formatPoints } from '@/lib/utils'

export function LevelBar({ points, compact = false, className }: { points: number; compact?: boolean; className?: string }) {
  const { level, percent, toNext } = levelProgress(points)
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <span className={cn('shrink-0 rounded-full border-[3px] border-ink bg-gold font-heading text-ink', compact ? 'px-2.5 text-sm' : 'px-3 py-0.5 text-base')}>
        Level {level}
      </span>
      <div className="min-w-0 flex-1">
        <Progress value={percent} aria-label={`Progress to level ${level + 1}`} />
        {!compact && <p className="mt-1 text-sm">{formatPoints(toNext)} points to level {level + 1}</p>}
      </div>
    </div>
  )
}

export function Stars({ count, className, label = `${count} of 3 stars` }: { count: number; className?: string; label?: string }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={label}>
      {[1, 2, 3].map((star) => (
        <StarIcon key={star} strokeWidth={2.4} className={cn('size-5 text-ink', star <= count ? 'fill-gold' : 'fill-white/60', className)} />
      ))}
    </span>
  )
}

export function MuteButton({ muted, onChange }: { muted: boolean; onChange: (muted: boolean) => void }) {
  return (
    <Button variant="secondary" size="icon" aria-pressed={muted} aria-label="Mute sound" title={muted ? 'Turn sound on' : 'Mute sound'} onClick={() => onChange(!muted)}>
      {muted ? <VolumeXIcon /> : <Volume2Icon />}
    </Button>
  )
}

/** The band, bouncing on the beat, with Pia the cat out front unless `pia` is off. */
export const Band = memo(function Band({ buddies, gear = {}, pia = true, beatSeconds, paused = false, className }: { buddies: Buddy[]; gear?: Gear; pia?: boolean; beatSeconds?: number; paused?: boolean; className?: string }) {
  return (
    <div
      className={cn('band flex items-end justify-center overflow-x-auto', className)}
      data-paused={paused}
      style={beatSeconds ? ({ '--beat': `${beatSeconds}s` } as CSSProperties) : undefined}
    >
      {pia && <Pia className="h-full min-w-0" />}
      {buddies.map((buddy) => <BuddyArt key={buddy.id} id={buddy.id} gear={gear[buddy.id]} className="h-full w-auto shrink-0" />)}
    </div>
  )
})

const PARTICLES: Record<WorldId, { path: string; colors: string[]; rises?: boolean }> = {
  forest: { path: 'M10 2q8 5 5 14l-5-3-5 3q-3-9 5-14z', colors: ['#ff9db8', '#ffc3d3'] },
  ocean: { path: 'M10 2a8 8 0 1 0 .01 0z', colors: ['#ffffff', '#d5fbf7'], rises: true },
  candy: { path: 'M10 1l2.500 5 6-1-2 5.500 2 5.500-6-1-2.500 5-2.500-5-6 1 2-5.500-2-5.500 6 1z', colors: ['#ffffff', '#ff9db8', '#ffd257'] },
  volcano: { path: 'M10 4a5 5 0 1 0 .01 0z', colors: ['#ffd873', '#ff9a5c'], rises: true },
  space: { path: 'M10 1l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', colors: ['#fff3b8', '#d9ccff'] },
  bamboo: { path: 'M10 2q6 8 0 16-6-8 0-16z', colors: ['#d7efb0', '#8dcc7a'] },
  lantern: { path: 'M10 2a7 7 0 1 0 .01 0z', colors: ['#ffd0a0', '#ff8a4c'], rises: true },
  snow: { path: 'M10 2q6 8 0 16-6-8 0-16z', colors: ['#f2d36b', '#e7c14a'] },
  firework: { path: 'M10 1l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', colors: ['#ffe08a', '#ff9ad5'], rises: true },
  star: { path: 'M10 1l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', colors: ['#fff3b8', '#c9d4ff'] },
  notea: { path: 'M10 2q8 5 5 14l-5-3-5 3q-3-9 5-14z', colors: ['#ff9db8', '#fff'] },
  notes: { path: 'M10 2a8 8 0 1 0 .01 0z', colors: ['#ffffff', '#b7e7ef'], rises: true },
  noted: { path: 'M10 4a5 5 0 1 0 .01 0z', colors: ['#ffd873', '#f5b52e'], rises: true },
  notef: { path: 'M10 2q6 8 0 16-6-8 0-16z', colors: ['#d7efb0', '#8dbb4b'] },
  notas: { path: 'M10 1l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', colors: ['#ffd0e0', '#b7e7ef'] },
  notdf: { path: 'M10 1l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', colors: ['#ffe08a', '#d7efb0'] },
  notad: { path: 'M10 2q8 5 5 14l-5-3-5 3q-3-9 5-14z', colors: ['#ffb08a', '#ffe08a'] },
  notesf: { path: 'M10 2a7 7 0 1 0 .01 0z', colors: ['#b7e7ef', '#d7efb0'], rises: true },
  fourkeys: { path: 'M10 1l2.500 5 6-1-2 5.500 2 5.500-6-1-2.500 5-2.500-5-6 1 2-5.500-2-5.500 6 1z', colors: ['#f7819f', '#3fb4c4', '#f5b52e', '#8dbb4b'] },
  concert: { path: 'M10 1l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', colors: ['#fff3b8', '#c9d4ff'] },
  wall: { path: 'M10 2q6 8 0 16-6-8 0-16z', colors: ['#f0d2a0', '#c4a46a'] },
  palace: { path: 'M10 1l2.500 5 6-1-2 5.500 2 5.500-6-1-2.500 5-2.500-5-6 1 2-5.500-2-5.500 6 1z', colors: ['#f7c548', '#e23f3f'] },
  li: { path: 'M10 2a8 8 0 1 0 .01 0z', colors: ['#ffffff', '#d5fbf7'], rises: true },
  tea: { path: 'M10 2q6 8 0 16-6-8 0-16z', colors: ['#d7efb0', '#6fbf73'] },
  moongate: { path: 'M10 2a7 7 0 1 0 .01 0z', colors: ['#fff6c8', '#f0d878'] },
  lanternst: { path: 'M10 2a7 7 0 1 0 .01 0z', colors: ['#ffd0a0', '#e8492f'], rises: true },
  dragonboat: { path: 'M10 2a8 8 0 1 0 .01 0z', colors: ['#ffffff', '#bff0ea'], rises: true },
  silk: { path: 'M10 4a5 5 0 1 0 .01 0z', colors: ['#ffe08a', '#e0a05a'], rises: true },
  temple: { path: 'M10 1l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', colors: ['#f7c548', '#c9b8f0'] },
  moonfest: { path: 'M10 1l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', colors: ['#fff3b8', '#f0c84a'] },
  pop: { path: 'M10 2a6 6 0 1 0 .01 0z', colors: ['#ffffff', '#ffd0e0', '#ffe08a'], rises: true },
}

export const Particles = memo(function Particles({ world }: { world: WorldId }) {
  const { path, colors, rises } = PARTICLES[world]
  const [pieces] = useState(() =>
    Array.from({ length: 14 }, (_, i) => ({
      left: `${(i * 37 + Math.random() * 14) % 100}%`,
      size: 10 + Math.random() * 14,
      seconds: 9 + Math.random() * 9,
      delay: Math.random() * -18,
      color: colors[i % colors.length],
    })),
  )
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {pieces.map((piece, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={cn('absolute top-0 opacity-80', rises ? 'rise' : 'drift')}
          style={{ left: piece.left, width: piece.size, fill: piece.color, animationDuration: `${piece.seconds}s`, animationDelay: `${piece.delay}s` }}
        >
          <path d={path} />
        </svg>
      ))}
    </div>
  )
})
