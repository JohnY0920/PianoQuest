import { buddyById, type BuddyId } from '@/data/worlds'
import type { Song } from './songs'

export type Instrument = 'bass' | 'pad' | 'wood' | 'flute' | 'shamisen' | 'mokkin' | 'don' | 'ka' | 'koto' | 'suzu' | 'shakuhachi' | 'biwa' | 'tsuzumi' | 'kane' | 'hyoshigi'

export interface BandEvent {
  beat: number
  beats: number
  instrument: Instrument
  midi: number
  level: number
}

const BEATS_PER_BAR = 4

/** Writes the backing track: a quiet base, plus one part for each buddy in the band. */
export function arrange(song: Song, band: readonly BuddyId[]): BandEvent[] {
  const events: BandEvent[] = []
  const add = (instrument: Instrument, beat: number, beats: number, midi: number, level: number) =>
    events.push({ instrument, beat, beats, midi, level })

  const parts = new Set(band.map((id) => buddyById(id).part))

  for (const chord of song.chords) {
    const [low, middle, high] = chord.tones
    add('pad', chord.beat, chord.beats, low, 0.5)
    add('pad', chord.beat, chord.beats, middle, 0.4)
    add('pad', chord.beat, chord.beats, high, 0.4)
    for (let at = 0; at < chord.beats; at += 2) add('bass', chord.beat + at, Math.min(2, chord.beats - at), low - 24, 0.8)

    if (parts.has('shamisen')) {
      for (let at = 0; at < chord.beats; at++) {
        add('shamisen', chord.beat + at + 0.5, 0.5, at % 2 ? high - 12 : low, 0.7)
      }
    }
    if (parts.has('mokkin')) {
      const climb = [low, middle, high, middle]
      for (let step = 0; step < chord.beats * 2; step++) {
        add('mokkin', chord.beat + step / 2, 0.5, climb[step % climb.length] + 12, step % 2 ? 0.35 : 0.5)
      }
    }
    if (parts.has('suzu')) add('suzu', chord.beat, 0.5, high + 12, 0.45)
    if (parts.has('biwa')) {
      add('biwa', chord.beat, 0.5, low, 0.7)
      add('biwa', chord.beat + 2, 0.5, high, 0.55)
    }
    if (parts.has('kane')) add('kane', chord.beat, 1, high, 0.55)
    if (parts.has('koto')) {
      const roll = [low - 12, low, middle, high, low + 12]
      roll.forEach((midi, step) => add('koto', chord.beat + step * 0.12, chord.beats, midi, 0.5))
      if (chord.beats >= 4) add('koto', chord.beat + 2.5, 1, high + 12, 0.4)
    }
  }

  const bars = Math.ceil(song.lengthBeats / BEATS_PER_BAR)
  for (let bar = 0; bar < bars; bar++) {
    const start = bar * BEATS_PER_BAR
    add('wood', start + 1, 0.25, 0, 0.35)
    add('wood', start + 3, 0.25, 0, 0.35)
    if (parts.has('tsuzumi')) {
      add('tsuzumi', start, 0.5, 0, 0.8)
      add('tsuzumi', start + 2.5, 0.5, 0, 0.55)
    }
    if (parts.has('hyoshigi')) {
      add('hyoshigi', start + 1, 0.25, 0, 0.7)
      add('hyoshigi', start + 3, 0.25, 0, 0.7)
    }
    if (parts.has('taiko')) {
      const fill = bar % 4 === 3
      add('don', start, 1, 0, 1)
      add('don', start + 1.5, 0.5, 0, 0.6)
      add('don', start + 2, 1, 0, 0.9)
      add('ka', start + 3, 0.5, 0, 0.7)
      add(fill ? 'don' : 'ka', start + 3.5, 0.5, 0, 0.6)
      if (fill) add('don', start + 3.75, 0.25, 0, 0.7)
    }
  }

  if (parts.has('flute')) {
    for (const note of song.notes) add('flute', note.beat, note.beats * 0.92, note.midi + 12, 0.5)
  }
  if (parts.has('shakuhachi')) {
    for (const note of song.notes) add('shakuhachi', note.beat, note.beats * 0.92, note.midi, 0.55)
  }

  return events.sort((a, b) => a.beat - b.beat)
}
