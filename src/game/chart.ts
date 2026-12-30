import { WORLDS } from '@/data/worlds'
import type { Song, SongNote } from './songs'

export type Lane = 0 | 1 | 2 | 3

/** The only keys in the game, left to right. */
export const LANES: { key: string; code: string; color: string }[] = [
  { key: 'A', code: 'KeyA', color: '#f7819f' },
  { key: 'S', code: 'KeyS', color: '#3fb4c4' },
  { key: 'D', code: 'KeyD', color: '#f5b52e' },
  { key: 'F', code: 'KeyF', color: '#8dbb4b' },
]
export const KEY_COUNT = LANES.length

export type Difficulty = 'easy' | 'medium' | 'hard'

export interface ChartNote {
  beat: number
  lane: Lane
  /** How long to keep the key down, in beats. Zero for a tap. */
  hold: number
  /** The melody pitch this note plays, or null for a drum hit. */
  midi: number | null
}

const HOLD_FROM_BEATS = 2
const LONGEST_HOLD = 3.5
const MAX_REPEATS = 2
/** A pair uses the key two steps away, so the two notes stay easy to tell apart. */
const pairLane = (lane: Lane) => ((lane + 2) % KEY_COUNT) as Lane

/**
 * Lanes follow the tune: higher pitches sit further right within each phrase,
 * and a change of pitch always changes lane. Long runs on one pitch move over
 * after two notes so no key has to be hammered.
 */
function followMelody(notes: readonly SongNote[]): Lane[] {
  const last = KEY_COUNT - 1
  const lanes: Lane[] = []
  let repeats = 0
  notes.forEach((note, index) => {
    const nearby = notes.filter((other) => Math.abs(other.beat - note.beat) <= 4).map((other) => other.midi)
    const pitches = [...new Set(nearby)].sort((a, b) => a - b)
    let lane = pitches.length === 1 ? 1 : Math.round((pitches.indexOf(note.midi) / (pitches.length - 1)) * last)
    const previous = lanes[index - 1]
    if (previous !== undefined) {
      const step = Math.sign(note.midi - notes[index - 1].midi)
      if (step === 0) {
        lane = repeats < MAX_REPEATS ? previous : previous === last ? last - 1 : previous + 1
      } else if (lane === previous) {
        lane = previous + step
        if (lane < 0 || lane > last) lane = previous - step
      }
    }
    repeats = lane === previous ? repeats + 1 : 1
    lanes.push(lane as Lane)
  })
  return lanes
}

/** Later worlds, and harder pop songs, fill more of the gaps with drum hits. */
function wantsFill(beat: number, difficulty: number) {
  const inBar = Math.floor(beat) % 4
  if (difficulty === 1) return inBar === 3
  if (difficulty === 2) return inBar % 2 === 1
  return difficulty >= 3
}

const LATE_WORLDS = new Set(['space', 'bamboo', 'lantern', 'snow', 'firework', 'star'])

export function chartLevel(song: Song, difficulty: Difficulty = 'medium') {
  if (song.world === 'pop') return { easy: 0, medium: 2, hard: 4 }[difficulty]
  const level = WORLDS.findIndex((world) => world.id === song.world)
  // Moon Rabbit Sky and later stay on the gentler patterns: few extra notes, and no pairs.
  return LATE_WORLDS.has(song.world) ? Math.min(level, 1) : level
}

export function windowsFor(song: Song) {
  return LATE_WORLDS.has(song.world) ? { perfect: 0.14, ok: 0.28 } : { perfect: 0.08, ok: 0.18 }
}

/** Turns a melody into something to play on A, S, D and F. */
export function buildChart(song: Song, difficulty: Difficulty = 'medium'): ChartNote[] {
  const level = chartLevel(song, difficulty)
  const lanes = followMelody(song.notes)
  const chart: ChartNote[] = []

  song.notes.forEach((note, index) => {
    const lane = lanes[index]
    const hold = note.beats >= HOLD_FROM_BEATS ? Math.min(LONGEST_HOLD, note.beats - 0.5) : 0
    chart.push({ beat: note.beat, lane, hold, midi: note.midi })
    if (hold) return

    const inBar = note.beat % 4
    const paired = level >= 2 && (inBar < 0.01 || (level >= 4 && Math.abs(inBar - 2) < 0.01))
    if (paired) chart.push({ beat: note.beat, lane: pairLane(lane), hold: 0, midi: null })

    if (note.beats >= 1 && index < lanes.length - 1 && wantsFill(note.beat, level)) {
      const free = Array.from({ length: KEY_COUNT }, (_, option) => option as Lane).filter(
        (option) => option !== lane && option !== lanes[index + 1] && !(paired && option === pairLane(lane)),
      )
      if (free.length) chart.push({ beat: note.beat + note.beats - 0.5, lane: free[index % free.length], hold: 0, midi: null })
    }
  })
  return chart.sort((a, b) => a.beat - b.beat || a.lane - b.lane)
}
