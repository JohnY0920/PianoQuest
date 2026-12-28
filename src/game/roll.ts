import type { TimedNote } from './judge'

export interface RollSection {
  notes: { note: TimedNote; index: number }[]
  bars: number[]
  /** When its last note ends, in seconds. */
  until: number
}

/**
 * Cuts a song into sections one screen tall. A single sheet for the whole song
 * grows past the largest layer some graphics chips can draw, and then nothing shows.
 */
export function splitRoll(notes: readonly TimedNote[], bars: readonly number[], fallSeconds: number): RollSection[] {
  const last = Math.max(...notes.map(({ time }) => time), ...bars)
  const sections = Array.from({ length: Math.floor(last / fallSeconds) + 1 }, (_, i): RollSection => ({ notes: [], bars: [], until: (i + 1) * fallSeconds }))
  const at = (time: number) => sections[Math.floor(time / fallSeconds)]
  notes.forEach((note, index) => {
    const section = at(note.time)
    section.notes.push({ note, index })
    section.until = Math.max(section.until, note.end ?? note.time)
  })
  for (const bar of bars) at(bar).bars.push(bar)
  return sections
}

/** Slides every section to its place, and drops the ones that are out of sight. */
export function moveRoll(roll: HTMLElement, sections: readonly RollSection[], now: number, fallSeconds: number) {
  const screens = now / fallSeconds
  sections.forEach(({ until }, i) => {
    const { style } = roll.children[i] as HTMLElement
    // Half a screen early, so a section is painted before it slides into view.
    const near = i < screens + 1.5 && now < until + fallSeconds
    const display = near ? 'block' : 'none'
    if (style.display !== display) style.display = display
    if (near) style.transform = `translate3d(0, ${((screens - i) * 100).toFixed(4)}%, 0)`
  })
}
