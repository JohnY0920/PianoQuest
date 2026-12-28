import { memo, type CSSProperties, type Ref } from 'react'
import { LANES } from '@/game/chart'
import type { TimedNote } from '@/game/judge'

interface FallingNotesProps {
  ref: Ref<HTMLDivElement>
  notes: readonly TimedNote[]
  /** When each bar starts, in seconds. */
  bars: readonly number[]
  keys: number
  /** Length of the whole song, in seconds. */
  duration: number
  /** How long a block takes to cross the lanes. */
  fallSeconds: number
  /** Height above the bottom edge where blocks land, in pixels. */
  floor: number
}

/** Shortest wait between two notes on one key, so quick repeats stay separate blocks. */
function closestRepeat(notes: readonly TimedNote[]) {
  const previous = new Map<number, number>()
  let closest = Infinity
  for (const { lane, time } of notes) {
    closest = Math.min(closest, time - (previous.get(lane) ?? -Infinity))
    previous.set(lane, time)
  }
  return closest
}

/**
 * The whole song on one tall sheet, like a piano roll: quick notes are squares
 * and held notes are as long as they last. Only the sheet moves, by sliding its
 * own height over the length of the song, so every block falls in step and the
 * browser never has to lay out or repaint them. Needs a size container around it.
 */
export const FallingNotes = memo(function FallingNotes({ ref, notes, bars, keys, duration, fallSeconds, floor }: FallingNotesProps) {
  const share = (seconds: number) => `${(seconds / duration) * 100}%`
  const side = `min(${84 / keys}cqw, 4.5rem)`
  const tapHeight = `min(${side}, ${share(closestRepeat(notes) * 0.88)})`
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-sheet
      className="absolute inset-x-0 will-change-transform"
      style={{ bottom: floor, height: `calc((100cqh - ${floor}px) * ${duration / fallSeconds})`, '--side': side } as CSSProperties}
    >
      {bars.map((time) => <div key={time} className="absolute inset-x-0 h-0.5 bg-white/25" style={{ bottom: share(time) }} />)}
      {notes.map(({ time, end, lane }, index) => (
        <div
          key={index}
          data-index={index}
          data-note={lane}
          data-hold={end !== undefined || undefined}
          className="absolute w-(--side) -translate-x-1/2 rounded-[22%/min(22%,1rem)] border-[3px] border-ink shadow-[inset_0_0_0_3px_#ffffff8c] data-[state=hit]:border-white data-[state=hit]:shadow-[inset_0_0_0_3px_#fff,0_0_18px_4px_#ffffffb3] data-[state=holding]:border-white data-[state=holding]:shadow-[inset_0_0_0_3px_#fff,0_0_18px_4px_#ffffffb3] data-[state=missed]:opacity-35 data-[state=missed]:grayscale"
          style={{
            left: `${((lane + 0.5) / keys) * 100}%`,
            bottom: share(time),
            height: end === undefined ? tapHeight : share(end - time),
            backgroundColor: LANES[lane].color,
          }}
        >
          <svg viewBox="0 0 40 30" className="absolute inset-x-0 bottom-0 h-[min(100%,var(--side))] w-full">
            <path d="M12 12v3M28 12v3" stroke="#4a2a3d" strokeWidth="4.500" strokeLinecap="round" />
            {end === undefined
              ? <path d="M16 19q4 4 8 0" stroke="#4a2a3d" strokeWidth="2.600" strokeLinecap="round" fill="none" />
              : <ellipse cx="20" cy="22" rx="3.800" ry="4.200" fill="#4a2a3d" />}
          </svg>
        </div>
      ))}
    </div>
  )
})
