import { describe, expect, it } from 'vitest'
import { BUDDIES, WORLDS } from '@/data/worlds'
import { arrange } from './arrange'
import { emptyTally, Judge, starsFor } from './judge'
import { layoutKeys } from './keyboard'
import {
  bandFor, emptyProgress, finishSong, levelFor, levelProgress, parseProgress, pointsForLevel,
} from './progress'
import { parseMelody, SONGS, songsInWorld } from './songs'

const perfectRun = (notes: number) => ({ ...emptyTally(), perfect: notes, points: notes * 100, combo: notes, maxCombo: notes })

describe('judging', () => {
  const notes = [{ time: 1, midi: 60 }, { time: 1.5, midi: 62 }]

  it.each([
    [1, 'perfect'], [0.92, 'perfect'], [1.08, 'perfect'],
    [0.9, 'ok'], [1.18, 'ok'], [0.82, 'ok'],
  ])('a press at %s seconds is %s', (time, expected) => {
    expect(new Judge(notes).press(60, time)?.judgement).toBe(expected)
  })

  it('ignores presses when no note is near', () => {
    const judge = new Judge(notes)
    expect(judge.press(60, 0.5)).toBeNull()
    expect(judge.tally).toEqual(emptyTally())
  })

  it('uses up the note when the wrong key is pressed, so mashing does not score', () => {
    const judge = new Judge(notes)
    expect(judge.press(64, 1)?.judgement).toBe('wrong')
    expect(judge.press(60, 1)).toBeNull()
    expect(judge.tally.points).toBe(0)
  })

  it('counts untouched notes as wrong once, and resets the combo', () => {
    const judge = new Judge(notes)
    judge.press(60, 1)
    expect(judge.tally.combo).toBe(1)
    expect(judge.sweep(1.6)).toEqual([])
    expect(judge.sweep(1.7)).toEqual([1])
    expect(judge.sweep(1.8)).toEqual([])
    expect(judge.finished).toBe(true)
    expect(judge.tally).toMatchObject({ perfect: 1, wrong: 1, points: 100, combo: 0, maxCombo: 1 })
  })

  it('judges fast repeats of one key in order', () => {
    const judge = new Judge([{ time: 1, midi: 60 }, { time: 1.15, midi: 60 }])
    expect(judge.press(60, 1)).toEqual({ judgement: 'perfect', index: 0 })
    expect(judge.press(60, 1.15)).toEqual({ judgement: 'perfect', index: 1 })
  })

  it('always gives at least one star', () => {
    expect(starsFor({ ...emptyTally(), wrong: 20 })).toBe(1)
    expect(starsFor({ ...emptyTally(), ok: 20, points: 1000 })).toBe(2)
    expect(starsFor(perfectRun(20))).toBe(3)
  })
})

describe('levels and unlocks', () => {
  it('changes level exactly at each threshold', () => {
    for (let level = 2; level <= 12; level++) {
      expect(levelFor(pointsForLevel(level) - 1)).toBe(level - 1)
      expect(levelFor(pointsForLevel(level))).toBe(level)
    }
    expect(levelProgress(0)).toEqual({ level: 1, percent: 0, toNext: 2000 })
  })

  it('reports every buddy and world unlocked by one song', () => {
    const { progress, outcome } = finishSong(emptyProgress(), 'sakura', perfectRun(50))
    expect(progress.points).toBe(5000)
    expect(outcome.newBuddies.map((buddy) => buddy.id)).toEqual(['kon'])
    expect(outcome.newWorlds.map((world) => world.id)).toEqual(['ocean'])
    expect(bandFor(progress).map((buddy) => buddy.id)).toEqual(['kon'])
  })

  it('keeps the best stars and score when a replay goes worse', () => {
    const first = finishSong(emptyProgress(), 'sakura', perfectRun(50)).progress
    const second = finishSong(first, 'sakura', { ...emptyTally(), wrong: 50 })
    expect(second.progress.best.sakura).toEqual({ stars: 3, points: 5000 })
    expect(second.outcome.newRecord).toBe(false)
  })

  it('opens each next world, and the last buddy, by scoring 70% on every song so far', () => {
    let points = 0
    WORLDS.forEach((world, index) => {
      expect(levelFor(points)).toBeGreaterThanOrEqual(world.unlockLevel)
      for (const song of songsInWorld(world.id)) points += song.notes.length * 70
      const next = WORLDS[index + 1]?.unlockLevel ?? BUDDIES.at(-1)!.unlockLevel
      expect(levelFor(points)).toBeGreaterThanOrEqual(next)
    })
  })
})

describe('saved progress', () => {
  it('survives a round trip', () => {
    const { progress } = finishSong(emptyProgress(), 'fuji', perfectRun(55))
    const saved = { ...progress, resting: ['kon' as const], muted: true }
    expect(parseProgress(JSON.stringify(saved))).toEqual(saved)
  })

  it.each([null, '', '{', 'null', '[]', '{"points":"9","best":{"sakura":{"stars":null}},"resting":"kon"}', '{"points":-5}'])(
    'starts fresh from %j', (raw) => expect(parseProgress(raw)).toEqual(emptyProgress()),
  )
})

describe('songs', () => {
  it('puts two songs in every world', () => {
    for (const world of WORLDS) expect(songsInWorld(world.id)).toHaveLength(2)
  })

  it.each(SONGS.map((song) => [song.title, song] as const))('%s has full bars, matching chords and a playable range', (_, song) => {
    const chordBeats = song.chords.reduce((sum, chord) => sum + chord.beats, 0)
    expect(song.lengthBeats).toBeCloseTo(chordBeats, 3)
    expect(song.lengthBeats % 4).toBeCloseTo(0, 3)
    const keys = layoutKeys(song.notes.map((note) => note.midi))
    expect(keys.whites.length).toBeGreaterThanOrEqual(8)
    expect(keys.whites.length).toBeLessThanOrEqual(10)
    const playable = new Set(keys.all.map((key) => key.midi))
    for (const note of song.notes) expect(playable.has(note.midi)).toBe(true)
  })

  it('rejects typos in a melody', () => {
    expect(() => parseMelody('C4:1 H4:1')).toThrow('H4:1')
  })

  it('adds a part for each buddy in the band', () => {
    const parts = (band: Parameters<typeof arrange>[1]) => new Set(arrange(SONGS[0], band).map((event) => event.instrument))
    const alone = parts([])
    const extra = { kon: 'flute', tako: 'shamisen', mochi: 'mokkin', doron: 'don', tsuki: 'koto' } as const
    for (const buddy of BUDDIES) {
      expect(alone.has(extra[buddy.id])).toBe(false)
      expect(parts([buddy.id]).has(extra[buddy.id])).toBe(true)
    }
  })
})
