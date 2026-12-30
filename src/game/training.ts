import { buildChart, type ChartNote, type Difficulty } from './chart'
import type { Song } from './songs'

export interface HardPart {
  from: number
  to: number
}

/** Missed notes, and notes packed closer than half a beat, grouped into parts to practise. */
export function hardParts(song: Song, misses: readonly number[], difficulty: Difficulty = 'medium'): HardPart[] {
  const chart = buildChart(song, difficulty)
  const hard = new Set(misses)
  chart.forEach((note, index) => {
    const next = chart[index + 1]
    if (note.hold === 0 && next && next.beat - note.beat <= 0.5) {
      hard.add(index)
      hard.add(index + 1)
    }
  })
  const beats = [...hard].sort((a, b) => a - b).map((index) => chart[index]?.beat).filter((beat) => beat !== undefined)
  const parts: HardPart[] = []
  for (const beat of beats) {
    const last = parts.at(-1)
    if (last && beat - last.to <= 2) last.to = Math.min(song.lengthBeats, beat + 2)
    else parts.push({ from: Math.max(0, beat - 1), to: Math.min(song.lengthBeats, beat + 2) })
  }
  return parts
}

/** A short song made from one hard part, so practice starts right away. */
export function sliceSong(song: Song, part: HardPart): Song {
  const shift = part.from
  const notes = song.notes
    .filter((note) => note.beat >= part.from && note.beat < part.to)
    .map((note) => ({ ...note, beat: note.beat - shift, beats: Math.min(note.beats, part.to - note.beat) }))
  const chords = song.chords
    .filter((chord) => chord.beat + chord.beats > part.from && chord.beat < part.to)
    .map((chord) => {
      const start = Math.max(chord.beat, part.from)
      const end = Math.min(chord.beat + chord.beats, part.to)
      return { ...chord, beat: start - shift, beats: end - start }
    })
  const length = Math.max(4, Math.ceil((part.to - part.from) / 4) * 4)
  if (!chords.length) chords.push({ beat: 0, beats: length, tones: [60, 64, 67] })
  return { ...song, notes, chords, lengthBeats: length }
}

export function partWasClean(chart: readonly ChartNote[], misses: readonly number[]) {
  return misses.length === 0 && chart.length > 0
}
