import { WORLDS, type World } from '@/data/worlds'
import type { Song, SongNote } from './songs'

export type Lane = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7

/** Left to right along the home row: four keys for the left hand, then four for the right. */
export const LANES: { key: string; code: string; color: string }[] = [
  { key: 'A', code: 'KeyA', color: '#f7819f' },
  { key: 'S', code: 'KeyS', color: '#3fb4c4' },
  { key: 'D', code: 'KeyD', color: '#f5b52e' },
  { key: 'F', code: 'KeyF', color: '#8dbb4b' },
  { key: 'J', code: 'KeyJ', color: '#a98ae6' },
  { key: 'K', code: 'KeyK', color: '#ff925c' },
  { key: 'L', code: 'KeyL', color: '#5c9df0' },
  { key: ';', code: 'Semicolon', color: '#e85a6b' },
]
export const LEFT_HAND_KEYS = 4

export const lanesIn = (world: World) => LANES.slice(0, world.keys)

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
/** Pairs use the matching finger of the other hand, or the nearest key it has. */
const pairLane = (lane: Lane, keys: number) => Math.min(LANES.length - 1 - lane, keys - 1) as Lane

/**
 * Lanes follow the tune: higher pitches sit further right within each phrase,
 * and a change of pitch always changes lane. Long runs on one pitch move over
 * after two notes so no key has to be hammered.
 */
function followMelody(notes: readonly SongNote[], keys: number): Lane[] {
  const last = keys - 1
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

/** Later worlds fill more of the gaps between melody notes with drum hits. */
function wantsFill(beat: number, difficulty: number) {
  const inBar = Math.floor(beat) % 4
  if (difficulty === 1) return inBar === 3
  if (difficulty === 2) return inBar % 2 === 1
  return difficulty >= 3
}

/** Turns a melody into something to play on the keys its world uses. */
export function buildChart(song: Song): ChartNote[] {
  const difficulty = WORLDS.findIndex((world) => world.id === song.world)
  const { keys } = WORLDS[difficulty]
  const lanes = followMelody(song.notes, keys)
  const chart: ChartNote[] = []

  song.notes.forEach((note, index) => {
    const lane = lanes[index]
    const hold = note.beats >= HOLD_FROM_BEATS ? Math.min(LONGEST_HOLD, note.beats - 0.5) : 0
    chart.push({ beat: note.beat, lane, hold, midi: note.midi })
    if (hold) return

    const inBar = note.beat % 4
    const paired = difficulty >= 2 && (inBar < 0.01 || (difficulty >= 4 && Math.abs(inBar - 2) < 0.01))
    if (paired) chart.push({ beat: note.beat, lane: pairLane(lane, keys), hold: 0, midi: null })

    if (note.beats >= 1 && index < lanes.length - 1 && wantsFill(note.beat, difficulty)) {
      const free = Array.from({ length: keys }, (_, option) => option as Lane).filter(
        (option) => option !== lane && option !== lanes[index + 1] && !(paired && option === pairLane(lane, keys)),
      )
      chart.push({ beat: note.beat + note.beats - 0.5, lane: free[index % free.length], hold: 0, midi: null })
    }
  })
  return chart.sort((a, b) => a.beat - b.beat)
}
