import { memo, type Ref } from 'react'
import { LANES } from '@/game/chart'
import type { TimedNote } from '@/game/judge'
import type { RollSection } from '@/game/roll'

interface FallingNotesProps {
  ref: Ref<HTMLDivElement>
  notes: readonly TimedNote[]
  sections: readonly RollSection[]
  keys: number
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
 * The song as a piano roll: quick notes are squares and held notes are as long
 * as they last. Blocks never move inside their section. `moveRoll` slides the
 * sections, so the browser doesn't have to lay out or repaint the blocks.
 */
export const FallingNotes = memo(function FallingNotes({ ref, notes, sections, keys, fallSeconds, floor }: FallingNotesProps) {
  const share = (seconds: number) => `${(seconds / fallSeconds) * 100}%`
  const repeat = closestRepeat(notes) * 0.88
  const tapSize = { aspectRatio: '1', maxHeight: Number.isFinite(repeat) ? share(repeat) : undefined }
  return (
    <div ref={ref} aria-hidden="true" data-roll className="absolute inset-x-0 top-0" style={{ bottom: floor }}>
      {sections.map((section, i) => (
        <div key={i} className="absolute inset-0 will-change-transform" style={{ display: 'none' }}>
          {section.bars.map((time) => <div key={time} className="absolute inset-x-0 h-0.5 bg-white/25" style={{ bottom: share(time - i * fallSeconds) }} />)}
          {section.notes.map(({ note: { time, end, lane }, index }) => (
            <div
              key={index}
              data-index={index}
              data-note={lane}
              data-hold={end !== undefined || undefined}
              className="absolute max-w-[4.5rem] -translate-x-1/2 rounded-[22%/min(22%,1rem)] border-[3px] border-ink shadow-[inset_0_0_0_3px_#ffffff8c] data-[state=hit]:border-white data-[state=hit]:shadow-[inset_0_0_0_3px_#fff,0_0_18px_4px_#ffffffb3] data-[state=holding]:border-white data-[state=holding]:shadow-[inset_0_0_0_3px_#fff,0_0_18px_4px_#ffffffb3] data-[state=missed]:opacity-35 data-[state=missed]:grayscale"
              style={{
                left: `${((lane + 0.5) / keys) * 100}%`,
                bottom: share(time - i * fallSeconds),
                width: `${84 / keys}%`,
                ...(end === undefined ? tapSize : { height: share(end - time) }),
                backgroundColor: LANES[lane].color,
              }}
            >
              <svg viewBox="0 0 40 30" className="absolute inset-x-0 bottom-0 aspect-square max-h-full w-full">
                <path d="M12 12v3M28 12v3" stroke="#4a2a3d" strokeWidth="4.500" strokeLinecap="round" />
                {end === undefined
                  ? <path d="M16 19q4 4 8 0" stroke="#4a2a3d" strokeWidth="2.600" strokeLinecap="round" fill="none" />
                  : <ellipse cx="20" cy="22" rx="3.800" ry="4.200" fill="#4a2a3d" />}
              </svg>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
})
