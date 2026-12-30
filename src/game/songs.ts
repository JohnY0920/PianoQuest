import type { WorldId } from '@/data/worlds'
import { EXTRA_SOURCES } from './extraSongs'
import { POP_SOURCES } from './popSongs'

export interface SongNote {
  /** Start, in beats from the beginning of the melody. */
  beat: number
  /** Length in beats. */
  beats: number
  midi: number
}

export interface Chord {
  beat: number
  beats: number
  /** Chord tones, lowest first, voiced around middle C. */
  tones: number[]
}

export interface Song {
  id: string
  title: string
  japanese: string
  meaning: string
  credit: string
  world: WorldId
  /** The last song of a world. It only counts when it earns 3 stars. */
  monster?: boolean
  bpm: number
  notes: SongNote[]
  chords: Chord[]
  lengthBeats: number
}

const PITCH_CLASS: Record<string, number> = {
  C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11,
}

export function parseMelody(source: string): { notes: SongNote[]; lengthBeats: number } {
  const notes: SongNote[] = []
  let beat = 0
  for (const token of source.split(/[\s|]+/).filter(Boolean)) {
    const match = /^(?:([A-G]#?)(\d)|r):(\d*\.?\d+)$/.exec(token)
    if (!match) throw new Error(`Bad melody token "${token}"`)
    const beats = Number(match[3])
    if (match[1]) {
      notes.push({ beat, beats, midi: (Number(match[2]) + 1) * 12 + PITCH_CLASS[match[1]] })
    }
    beat += beats
  }
  return { notes, lengthBeats: beat }
}

const CHORD_SHAPES: Record<string, number[]> = { '': [0, 4, 7], m: [0, 3, 7], '5': [0, 7, 12] }

export function parseChords(source: string): Chord[] {
  const chords: Chord[] = []
  let beat = 0
  for (const token of source.split(/[\s|]+/).filter(Boolean)) {
    const match = /^([A-G]#?)(m|5)?:(\d+)$/.exec(token)
    if (!match) throw new Error(`Bad chord token "${token}"`)
    const pitch = PITCH_CLASS[match[1]]
    const root = pitch >= 7 ? 48 + pitch : 60 + pitch
    const beats = Number(match[3])
    chords.push({ beat, beats, tones: CHORD_SHAPES[match[2] ?? ''].map((step) => root + step) })
    beat += beats
  }
  return chords
}

/** `L` marks a long-short pair, the bouncy rhythm many shoka songs use. */
const L = '.667'
const S = '.333'

const MOMOTARO = `
  A4:1.5 B4:.5 A4:.5 A4:.5 F#4:1 | A4:.5 A4:.5 F#4:.5 D4:.5 E4:2 |
  D4:.5 D4:.5 E4:.5 E4:.5 F#4:.5 F#4:.5 E4:1 | F#4:.5 F#4:.5 B4:.5 B4:.5 A4:2 |
  D5:.5 D5:.5 A4:1 F#4:.5 F#4:.5 B4:.5 B4:.5 | A4:.5 A4:.5 F#4:.5 E4:.5 D4:2 |`
const MOMOTARO_CHORDS = `
  D:4 | D:2 A:2 | D:1 Em:1 D:1 A:1 | Bm:2 A:2 | D:2 Bm:2 | A:2 D:2 |`

const MATSURI_CHORDS = `
  D:2 G:2 | D:2 A:2 | A:4 | A:2 D:2 | D:4 | D:4 | D:2 G:2 | A:2 D:2 |`

const SOURCES: SongSource[] = [
  {
    id: 'sakura', title: 'Sakura Sakura', japanese: 'さくらさくら', meaning: 'Cherry blossoms',
    credit: 'Traditional, Edo period', world: 'forest', bpm: 84,
    melody: `
      A4:1 A4:1 B4:2 | A4:1 A4:1 B4:2 | A4:1 B4:1 C5:1 B4:1 | A4:1 B4:.5 A4:.5 F4:2 |
      E4:1 C4:1 E4:1 F4:1 | E4:1 E4:.5 C4:.5 B3:2 | A4:1 B4:1 C5:1 B4:1 | A4:1 B4:.5 A4:.5 F4:2 |
      E4:1 C4:1 E4:1 F4:1 | E4:1 E4:.5 C4:.5 B3:2 | A4:1 A4:1 B4:2 | A4:1 A4:1 B4:2 |
      E4:1 F4:1 B4:.5 A4:.5 F4:1 | E4:4`,
    harmony: `
      Am:4 | Am:4 | Am:4 | F:4 | Am:4 | E5:4 | Am:4 | F:4 |
      Am:4 | E5:4 | Am:4 | Am:4 | F:4 | E5:4`,
  },
  {
    id: 'donguri', title: 'Donguri Korokoro', japanese: 'どんぐりころころ', meaning: 'The rolling acorn',
    credit: 'Tadashi Yanada, 1921', world: 'forest', bpm: 82,
    melody: `
      G4:1 E4:.5 E4:.5 F4:.5 E4:.5 D4:.5 C4:.5 | G4:1 E4:.5 E4:.5 D4:2 |
      E4:.5 E4:.5 G4:.5 G4:.5 A4:.5 A4:1 A4:.5 | C5:1 E4:.5 E4:.5 G4:2 |
      G4:.5 G4:.5 E4:.5 E4:.5 F4:.5 E4:.5 D4:.5 C4:.5 | G4:1 E4:.5 E4:.5 D4:2 |
      G4:1 E4:1 A4:1 G4:.5 G4:.5 | A4:.5 A4:.5 B4:.5 B4:.5 C5:2`,
    harmony: `
      C:2 F:2 | C:2 G:2 | C:2 F:2 | C:2 G:2 | C:2 F:2 | C:2 G:2 | C:2 F:2 | G:2 C:2`,
  },
  {
    id: 'urashima', title: 'Urashima Taro', japanese: '浦島太郎', meaning: 'The boy who rode a turtle',
    credit: 'School song, 1911', world: 'ocean', bpm: 92,
    melody: `
      C4:${L} C4:${S} F4:1 G4:${L} G4:${S} A4:1 | C5:.5 C5:.5 A4:${L} F4:${S} G4:2 |
      A4:${L} A4:${S} G4:.5 G4:.5 F4:${L} F4:${S} D4:1 | C4:${L} C4:${S} F4:${L} G4:${S} A4:2 |
      A4:${L} A#4:${S} C5:.5 D5:.5 C5:${L} C5:${S} A4:1 | G4:.5 G4:.5 A4:${L} F4:${S} G4:2 |
      C5:${L} C5:${S} A4:.5 G4:.5 F4:${L} F4:${S} D4:.5 D4:.5 | C4:.5 F4:.5 A4:${L} G4:${S} F4:2`,
    harmony: `
      F:2 C:1 F:1 | F:2 C:2 | F:1 C:1 Dm:2 | F:4 | F:2 C:1 F:1 | C:4 | F:2 Dm:1 A#:1 | F:1 C:1 F:2`,
  },
  {
    id: 'soran', title: 'Soran Bushi', japanese: 'ソーラン節', meaning: 'The herring fishers’ song',
    credit: 'Traditional, Hokkaido', world: 'ocean', bpm: 104,
    melody: `
      E4:2.5 D4:.5 G4:.5 G4:.5 | E4:.5 D4:.5 E4:.5 E4:.5 D4:1 C4:.5 A3:.5 |
      G3:.5 E4:.5 E4:.5 E4:.5 D4:1 C4:.5 A3:.5 | A3:1 A3:1 A3:1 A3:1 |
      r:.5 D4:.5 E4:.5 E4:.5 E4:.5 G4:.5 E4:.5 D4:.5 | E4:.5 G4:.5 E4:.5 E4:.5 D4:.5 D4:.5 C4:.5 A3:.5 |
      r:.5 E3:.5 G3:.5 E3:.5 G3:.5 A3:.5 C4:.5 C4:.5 | A3:.5 D4:.5 D4:.5 C4:.5 C4:1 A3:.5 G3:.5 |
      A3:1 G3:.5 G3:.5 A3:.5 C4:.5 E4:1 | G4:1 D4:1 C4:.5 A3:.5 D4:.5 D4:.5 |
      C4:.5 G3:.5 A3:.5 A3:.5 A3:1 A3:1 | A3:.5 A3:.5 A3:1 A3:.5 A3:.5 A3:1`,
    harmony: `
      Am:4 | Am:2 Dm:2 | Am:2 Dm:2 | Am:4 | Am:4 | Am:2 Dm:2 |
      Am:2 C:2 | Dm:2 C:2 | Am:2 C:2 | G:2 Dm:2 | Am:4 | Am:4`,
  },
  {
    id: 'chatsumi', title: 'Chatsumi', japanese: '茶摘み', meaning: 'Picking tea leaves',
    credit: 'School song, 1912', world: 'candy', bpm: 108,
    melody: `
      r:1 D4:1 G4:1 A4:1 | B4:1.5 B4:.5 B4:1 B4:1 | D5:1.5 D5:.5 D5:1 B4:1 | A4:1 G4:1 A4:2 |
      r:1 B4:1 B4:1 D5:1 | B4:1.5 B4:.5 B4:1 A4:1 | B4:1.5 B4:.5 A4:1 G4:1 | E4:1 E4:1 D4:2 |
      r:1 D4:1 G4:1 A4:1 | B4:1.5 B4:.5 B4:1 B4:1 | D5:1.5 D5:.5 D5:1 B4:1 | A4:1 G4:1 A4:2 |
      r:1 D5:1 D5:1 B4:1 | A4:1.5 A4:.5 G4:1 E4:1 | D4:1 G4:1 A4:1.5 B4:.5 | G4:4`,
    harmony: `
      G:4 | G:4 | G:4 | D:4 | G:4 | G:2 D:2 | G:2 D:2 | Em:2 D:2 |
      G:4 | G:4 | G:4 | D:4 | G:4 | D:2 Em:2 | G:2 D:2 | G:4`,
  },
  {
    id: 'momotaro', title: 'Momotaro', japanese: '桃太郎', meaning: 'Peach Boy and his dumplings',
    credit: 'Teiichi Okano, 1911', world: 'candy', bpm: 112,
    melody: MOMOTARO + MOMOTARO,
    harmony: MOMOTARO_CHORDS + MOMOTARO_CHORDS,
  },
  {
    id: 'fuji', title: 'Fuji no Yama', japanese: 'ふじの山', meaning: 'Mount Fuji',
    credit: 'School song, 1911', world: 'volcano', bpm: 120,
    melody: `
      A4:1.5 A4:.5 B4:1 A4:1 | F#4:1 D4:.5 E4:.5 F#4:2 | E4:1.5 A4:.5 A4:1 G4:.5 F#4:.5 | E4:4 |
      A4:1.5 A4:.5 F#4:1 D4:1 | B4:1.5 C#5:.5 D5:1 B4:1 | A4:1.5 B4:.5 A4:.5 G4:.5 F#4:.5 E4:.5 | D4:4 |
      E4:1.5 E4:.5 E4:1 E4:1 | D4:.5 E4:.5 F#4:.5 G4:.5 A4:2 | B4:1.5 C#5:.5 D5:1 B4:1 | A4:4 |
      D5:2 B4:1 G4:1 | F#4:1.5 F#4:.5 B4:1 A4:1 | G4:1 F#4:1 E4:1.5 D4:.5 | D4:4`,
    harmony: `
      D:4 | D:4 | A:4 | A:4 | D:4 | G:4 | D:2 A:2 | D:4 |
      A:4 | D:4 | G:4 | D:4 | G:4 | Bm:2 D:2 | Em:2 A:2 | D:4`,
  },
  {
    id: 'matsuri', title: 'Mura Matsuri', japanese: '村祭', meaning: 'The village festival',
    credit: 'School song, 1912', world: 'volcano', bpm: 96,
    melody: `
      A4:1 A4:${L} A4:${S} A4:.5 B4:.5 G4:.5 E4:.5 | D4:${L} D4:${S} E4:.5 F#4:.5 E4:2 |
      E4:1 A4:.5 A4:.5 G4:.5 F#4:.5 E4:.5 D4:.5 | A3:${L} A3:${S} B3:.5 E4:.5 D4:2 |
      A3:.5 A3:.5 D4:.5 D4:.5 F#4:.5 F#4:.5 A4:1 | F#4:.5 F#4:.5 D4:.5 D4:.5 F#4:.5 D4:.5 A3:1 |
      A4:${L} A4:${S} A4:.5 A4:.5 A4:.5 B4:.5 G4:.5 E4:.5 | D4:${L} E4:${S} F#4:.5 E4:.5 D4:2 |
      A4:1 A4:${L} A4:${S} A4:.5 B4:.5 G4:.5 E4:.5 | D4:${L} D4:${S} E4:.5 F#4:.5 E4:2 |
      E4:1 A4:.5 A4:.5 G4:.5 F#4:.5 E4:.5 D4:.5 | A3:${L} A3:${S} B3:.5 E4:.5 D4:2 |
      A3:.5 A3:.5 D4:.25 D4:.25 D4:.5 F#4:.5 F#4:.25 F#4:.25 A4:1 |
      F#4:.5 F#4:.5 D4:.25 D4:.25 D4:.5 F#4:.5 D4:.25 D4:.25 A3:1 |
      A4:${L} A4:${S} A4:.5 A4:.5 A4:.5 B4:.5 G4:.5 E4:.5 | D4:${L} E4:${S} F#4:.5 E4:.5 D4:2`,
    harmony: MATSURI_CHORDS + MATSURI_CHORDS,
  },
  {
    id: 'usagi', title: 'Usagi', japanese: 'うさぎ', meaning: 'The rabbit who jumps at the moon',
    credit: 'Traditional, Edo period', world: 'space', bpm: 124,
    melody: `
      F4:1 F4:.5 A4:.5 B4:.5 A4:.5 B4:1 | F4:.5 F4:.5 F4:.5 A4:.5 B4:.5 A4:.5 B4:1 |
      A4:.5 B4:.5 C5:.5 C5:.5 B4:.5 A4:.5 F4:.5 E4:.5 | A4:.5 F4:.5 E4:1 F4:.5 E4:.5 D4:1 | E4:4 |
      F4:.5 F4:.5 F4:.5 A4:.5 B4:.5 A4:.5 B4:.5 B4:.5 | F4:.5 F4:.5 F4:.5 A4:.5 B4:.5 A4:.5 B4:.5 B4:.5 |
      A4:.5 B4:.5 C5:.5 C5:.5 B4:.5 A4:.5 F4:.5 E4:.5 | A4:.5 F4:.5 E4:.5 E4:.5 F4:.5 E4:.5 D4:.5 D4:.5 |
      E4:.5 E4:.5 E4:1 E4:2`,
    harmony: `
      Dm:2 E5:2 | Dm:2 E5:2 | Am:2 F:2 | F:2 Dm:2 | E5:4 |
      Dm:2 E5:2 | Dm:2 E5:2 | Am:2 F:2 | F:2 Dm:2 | E5:4`,
  },
  {
    id: 'kojo', title: 'Kojo no Tsuki', japanese: '荒城の月', meaning: 'Moon over the ruined castle',
    credit: 'Rentaro Taki, 1901', world: 'space', bpm: 126,
    melody: `
      F#4:1 F#4:1 B4:1 C#5:1 | D5:1 C#5:1 B4:2 | G4:1 G4:1 F#4:1 F4:1 | F#4:4 |
      F#4:1 F#4:1 B4:1 C#5:1 | D5:1 C#5:1 B4:2 | G4:1 E4:1 F#4:1.5 F#4:.5 | B3:4 |
      D4:1 D4:1 C#4:1 B3:1 | G4:1.5 G4:.5 F#4:2 | E4:1 F#4:1 G4:1 G4:1 | F#4:4 |
      F#4:1 F#4:1 B4:1 C#5:1 | D5:1 C#5:1 B4:2 | G4:1 E4:1 F#4:1 F#4:1 | B3:4 |
      D4:.5 D4:.5 D4:.5 D4:.5 C#4:.5 C#4:.5 B3:.5 B3:.5 | G4:1 G4:.5 G4:.5 F#4:2 |
      E4:.5 E4:.5 F#4:.5 F#4:.5 G4:.5 G4:.5 G4:.5 G4:.5 | F#4:1 F#4:1 F#4:2 |
      F#4:.5 F#4:.5 F#4:.5 F#4:.5 B4:.5 B4:.5 C#5:.5 C#5:.5 | D5:.5 D5:.5 C#5:.5 C#5:.5 B4:2 |
      G4:.5 G4:.5 E4:.5 E4:.5 F#4:.5 F#4:.5 F#4:1 | B3:4`,
    harmony: `
      Bm:4 | Bm:4 | Em:2 F#:2 | F#:4 | Bm:4 | Bm:4 | Em:2 F#:2 | Bm:4 |
      Bm:4 | Em:2 F#:2 | Em:4 | F#:4 | Bm:4 | Bm:4 | Em:2 F#:2 | Bm:4 |
      Bm:4 | Em:2 F#:2 | Em:4 | F#:4 | Bm:4 | Bm:4 | Em:2 F#:2 | Bm:4`,
  },
]

export type SongSource = Omit<Song, 'notes' | 'chords' | 'lengthBeats'> & { melody: string; harmony: string }

const build = (source: SongSource): Song => {
  const { melody, harmony, ...song } = source
  return { ...song, ...parseMelody(melody), chords: parseChords(harmony) }
}

export const SONGS: Song[] = [...SOURCES, ...EXTRA_SOURCES].map(build)
export const POP_SONGS: Song[] = POP_SOURCES.map(build)
export const ALL_SONGS: Song[] = [...SONGS, ...POP_SONGS]

export const songById = (id: string) => ALL_SONGS.find((song) => song.id === id)
export const songsInWorld = (world: WorldId) => SONGS.filter((song) => song.world === world)
export const monsterOf = (world: WorldId) => songsInWorld(world).find((song) => song.monster)
