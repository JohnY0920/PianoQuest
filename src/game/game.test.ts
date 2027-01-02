import { describe, expect, it } from 'vitest'
import { BUDDIES, popBuddyNeed, WORLDS } from '@/data/worlds'
import { arrange } from './arrange'
import { buildChart, chartLevel, KEY_COUNT } from './chart'
import { emptyTally, Judge, starsFor } from './judge'
import { buddyReply, pianoAdvice, spendPianoBuddy, usesLeft } from './pianoBuddy'
import {
  BAND_LIMIT, bandFor, buyInstrument, emptyProgress, equipInstrument, finaleCleared, finishSong, isSongUnlocked, isWorldUnlocked, levelFor, levelProgress, parseProgress, pointsForLevel,
} from './progress'
import { ALL_SONGS, monsterOf, parseMelody, POP_SONGS, SONGS, songsInWorld } from './songs'
import { songById } from './songs'

const perfectRun = (notes: number) => ({ ...emptyTally(), perfect: notes, points: notes * 100, combo: notes, maxCombo: notes })

describe('judging', () => {
  const notes = [{ time: 1, lane: 0 }, { time: 1.5, lane: 2 }]

  it.each([
    [1, 'perfect'], [0.92, 'perfect'], [1.08, 'perfect'],
    [0.9, 'ok'], [1.18, 'ok'], [0.82, 'ok'],
  ])('a press at %s seconds is %s', (time, expected) => {
    expect(new Judge(notes).press(0, time)?.judgement).toBe(expected)
  })

  it('ignores presses when no note is near', () => {
    const judge = new Judge(notes)
    expect(judge.press(0, 0.5)).toBeNull()
    expect(judge.tally).toEqual(emptyTally())
  })

  it('uses up the note when the wrong key is pressed, so mashing does not score', () => {
    const judge = new Judge(notes)
    expect(judge.press(3, 1)?.judgement).toBe('wrong')
    expect(judge.press(0, 1)).toBeNull()
    expect(judge.tally.points).toBe(0)
  })

  it('counts untouched notes as wrong once, and resets the combo', () => {
    const judge = new Judge(notes)
    judge.press(0, 1)
    expect(judge.tally.combo).toBe(1)
    expect(judge.sweep(1.6)).toEqual([])
    expect(judge.sweep(1.7)).toEqual([{ judgement: 'wrong', index: 1 }])
    expect(judge.sweep(1.8)).toEqual([])
    expect(judge.tally).toMatchObject({ perfect: 1, wrong: 1, points: 100, combo: 0, maxCombo: 1 })
  })

  it('scores both keys of a pair', () => {
    const judge = new Judge([{ time: 1, lane: 0 }, { time: 1, lane: 3 }])
    expect(judge.press(3, 1)).toEqual({ judgement: 'perfect', index: 1 })
    expect(judge.press(0, 1.02)).toEqual({ judgement: 'perfect', index: 0 })
  })

  it('judges fast repeats of one key in order', () => {
    const judge = new Judge([{ time: 1, lane: 1 }, { time: 1.15, lane: 1 }])
    expect(judge.press(1, 1)).toEqual({ judgement: 'perfect', index: 0 })
    expect(judge.press(1, 1.15)).toEqual({ judgement: 'perfect', index: 1 })
  })

  describe('held notes', () => {
    const held = [{ time: 1, lane: 1, end: 2 }]

    it('scores again when held to the end, with no need to let go', () => {
      const judge = new Judge(held)
      judge.press(1, 1)
      expect(judge.isHolding(0)).toBe(true)
      expect(judge.sweep(1.9)).toEqual([])
      expect(judge.sweep(2)).toEqual([{ judgement: 'perfect', index: 0 }])
      expect(judge.release(1, 2.3)).toBeNull()
      expect(judge.tally).toMatchObject({ perfect: 2, points: 200, combo: 2 })
    })

    it('forgives letting go slightly early, but not halfway', () => {
      const close = new Judge(held)
      close.press(1, 1)
      expect(close.release(1, 1.85)?.judgement).toBe('perfect')
      const halfway = new Judge(held)
      halfway.press(1, 1)
      expect(halfway.release(1, 1.5)?.judgement).toBe('wrong')
      expect(halfway.sweep(3)).toEqual([])
      expect(halfway.tally).toMatchObject({ perfect: 1, wrong: 1, combo: 0 })
    })

    it('costs only one wrong when missed', () => {
      const judge = new Judge(held)
      judge.sweep(3)
      expect(judge.tally.wrong).toBe(1)
    })
  })

  it('always gives at least one star', () => {
    expect(starsFor({ ...emptyTally(), wrong: 20 })).toBe(1)
    expect(starsFor({ ...emptyTally(), ok: 20, points: 1000 })).toBe(2)
    expect(starsFor(perfectRun(20))).toBe(3)
  })
})

describe('charts', () => {
  const charts = ALL_SONGS.flatMap((song) => (song.world === 'pop' ? (['easy', 'medium', 'hard'] as const) : (['medium'] as const)).map((difficulty) => [`${song.title} ${difficulty}`, song, buildChart(song, difficulty)] as const))

  it.each(charts)('%s is playable on A, S, D and F', (_, song, chart) => {
    expect(chart.filter((note) => note.midi !== null).map((note) => note.midi)).toEqual(song.notes.map((note) => note.midi))
    expect([...new Set(chart.map((note) => note.lane))].sort()).toEqual(Array.from({ length: KEY_COUNT }, (_, lane) => lane))
    chart.forEach((note, index) => {
      const together = chart.filter((other) => other.beat === note.beat).map((other) => other.lane)
      expect(together.length).toBeLessThanOrEqual(2)
      expect(new Set(together).size).toBe(together.length)
      // Pairs take one key from each hand.
      if (together.length === 2) expect(together[0]).not.toBe(together[1])
      const nextHere = chart.slice(index + 1).find((other) => other.lane === note.lane)
      if (nextHere) expect(nextHere.beat - note.beat - note.hold).toBeGreaterThanOrEqual(0.25 - 1e-6)
      // Only one key is ever held, and nothing else needs pressing meanwhile.
      if (note.hold) expect(chart.some((other) => other.beat > note.beat && other.beat < note.beat + note.hold)).toBe(false)
    })
  })

  it('changes lane whenever the tune changes pitch', () => {
    for (const [, , chart] of charts) {
      const melody = chart.filter((note) => note.midi !== null)
      melody.slice(1).forEach((note, index) => {
        if (note.midi !== melody[index].midi) expect(note.lane).not.toBe(melody[index].lane)
      })
    }
  })

  it('has holds in the festival songs', () => {
    for (const song of SONGS) expect(buildChart(song).some((note) => note.hold > 0)).toBe(true)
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
    const monster = songById('hotaru')!
    const lost = finishSong(emptyProgress(), monster, { ...emptyTally(), wrong: 20, points: 200 })
    expect(lost.outcome.monsterLost).toBe(true)
    expect(lost.progress.points).toBe(0)
    expect(lost.outcome.newBuddies).toEqual([])
    const twoStars = finishSong(emptyProgress(), monster, { ...emptyTally(), perfect: 10, wrong: 10, points: 1000 })
    expect(twoStars.outcome.stars).toBe(2)
    expect(twoStars.outcome.monsterLost).toBe(false)
    expect(twoStars.outcome.newBuddies.map((buddy) => buddy.id)).toEqual(['kon'])
    const won = finishSong(emptyProgress(), monster, perfectRun(50))
    expect(won.progress.points).toBe(5000)
    expect(won.outcome.newBuddies.map((buddy) => buddy.id)).toEqual(['kon'])
    expect(bandFor(won.progress).map((buddy) => buddy.id)).toEqual(['kon'])
  })

  it('welcomes secret pop buddies one by one for 2 or 3 stars on medium or hard', () => {
    const twoStars = { ...emptyTally(), perfect: 10, wrong: 10, points: 1000 }
    expect(BUDDIES.filter((buddy) => buddy.world === 'pop')).toHaveLength(15)
    expect(popBuddyNeed(BUDDIES.find((buddy) => buddy.id === 'mimi')!)).toBe(1)
    expect(popBuddyNeed(BUDDIES.find((buddy) => buddy.id === 'chiku')!)).toBe(29)
    expect(finishSong(emptyProgress(), POP_SONGS[0], twoStars, [], 'easy').outcome.newBuddies).toEqual([])
    expect(finishSong(emptyProgress(), POP_SONGS[0], { ...emptyTally(), wrong: 20 }, [], 'medium').outcome.newBuddies).toEqual([])
    const first = finishSong(emptyProgress(), POP_SONGS[0], twoStars, [], 'hard')
    expect(first.outcome.newBuddies.map((buddy) => buddy.id)).toEqual(['mimi'])
    expect(finishSong(first.progress, POP_SONGS[0], perfectRun(20), [], 'medium').outcome.newBuddies).toEqual([])
    const secondSong = finishSong(first.progress, POP_SONGS[1], twoStars, [], 'medium')
    expect(secondSong.outcome.newBuddies).toEqual([])
    const secondBuddy = finishSong(secondSong.progress, POP_SONGS[2], twoStars, [], 'hard')
    expect(secondBuddy.outcome.newBuddies.map((buddy) => buddy.id)).toEqual(['usa'])
  })

  it('opens the next world song only after 2 or 3 stars on the song before it', () => {
    const sakura = songById('sakura')!
    const donguri = songById('donguri')!
    expect(isSongUnlocked(sakura, {})).toBe(true)
    expect(isSongUnlocked(donguri, {})).toBe(false)
    expect(isWorldUnlocked(WORLDS[1], {})).toBe(false)
    const oneStar = finishSong(emptyProgress(), sakura, { ...emptyTally(), wrong: 20 }).progress
    expect(isSongUnlocked(donguri, oneStar.best)).toBe(false)
    const twoStars = finishSong(emptyProgress(), sakura, { ...emptyTally(), perfect: 10, wrong: 10, points: 1000 }).progress
    expect(isSongUnlocked(donguri, twoStars.best)).toBe(true)
  })

  it('keeps the best stars and score when a replay goes worse', () => {
    const sakura = songById('sakura')!
    const first = finishSong(emptyProgress(), sakura, perfectRun(50)).progress
    const second = finishSong(first, sakura, { ...emptyTally(), wrong: 50 })
    expect(second.progress.best.sakura).toEqual({ stars: 3, points: 5000 })
    expect(second.outcome.newRecord).toBe(false)
  })

  it('makes each world a little harder than the one before, and leaves the first four worlds as they were', () => {
    expect(WORLDS.slice(0, 4).map((world) => world.fallSeconds)).toEqual([2.1, 1.95, 1.8, 1.7])
    WORLDS.slice(1).forEach((world, index) => {
      expect(world.fallSeconds).toBeLessThan(WORLDS[index].fallSeconds)
    })
    expect(chartLevel(songById('fuji')!)).toBe(3)
    expect(chartLevel(songById('ocha')!)).toBe(3)
    expect(chartLevel(songById('panda1')!)).toBe(4)
    expect(chartLevel(songById('ode')!)).toBe(4)
  })

  it('opens planet 3 after 2 stars on Ode Finale', () => {
    const jasmine = songById('jasmine')!
    expect(isSongUnlocked(jasmine, {})).toBe(false)
    const opened = finishSong(emptyProgress(), songById('finale')!, { ...emptyTally(), perfect: 10, wrong: 10, points: 1000 }).progress
    expect(isSongUnlocked(jasmine, opened.best)).toBe(true)
    expect(isWorldUnlocked(WORLDS.find((world) => world.id === 'wall')!, opened.best)).toBe(true)
  })

  it('opens the trip to Rhythm Quest after 2 or 3 stars on Full Moon Finale', () => {
    expect(finaleCleared({})).toBe(false)
    const oneStar = finishSong(emptyProgress(), songById('fullmoon')!, { ...emptyTally(), wrong: 20 }).progress
    expect(finaleCleared(oneStar.best)).toBe(false)
    const twoStars = finishSong(emptyProgress(), songById('fullmoon')!, { ...emptyTally(), perfect: 10, wrong: 10, points: 1000 }).progress
    expect(finaleCleared(twoStars.best)).toBe(true)
  })

  it('opens part two after 2 stars on the Star Festival monster song', () => {
    const ode = songById('ode')!
    expect(isSongUnlocked(ode, {})).toBe(false)
    const opened = finishSong(emptyProgress(), songById('tanabata3')!, { ...emptyTally(), perfect: 10, wrong: 10, points: 1000 }).progress
    expect(isSongUnlocked(ode, opened.best)).toBe(true)
    expect(isWorldUnlocked(WORLDS.find((world) => world.id === 'notea')!, opened.best)).toBe(true)
  })

  it('keeps only 5 buddies in the band and sends the newest ones to the inventory', () => {
    let progress = emptyProgress()
    for (const world of WORLDS.slice(0, BAND_LIMIT)) {
      progress = finishSong(progress, monsterOf(world.id)!, { ...emptyTally(), perfect: 10, wrong: 10, points: 1000 }).progress
    }
    expect(bandFor(progress)).toHaveLength(BAND_LIMIT)
    const sixth = finishSong(progress, monsterOf(WORLDS[BAND_LIMIT].id)!, { ...emptyTally(), perfect: 10, wrong: 10, points: 1000 })
    expect(sixth.outcome.newBuddies.map((buddy) => buddy.id)).toEqual(['suzu'])
    expect(sixth.outcome.waitingBuddies.map((buddy) => buddy.id)).toEqual(['suzu'])
    expect(bandFor(sixth.progress).map((buddy) => buddy.id)).toEqual(['kon', 'tako', 'mochi', 'doron', 'tsuki'])
    expect(sixth.progress.resting).toEqual(['suzu'])
  })

  it('opens each next world after 2 stars on the previous monster song', () => {
    let progress = emptyProgress()
    WORLDS.forEach((world, index) => {
      expect(isWorldUnlocked(world, progress.best)).toBe(true)
      for (const song of songsInWorld(world.id)) {
        expect(isSongUnlocked(song, progress.best)).toBe(true)
        progress = finishSong(progress, song, { ...emptyTally(), perfect: 10, wrong: 10, points: 1000 }).progress
      }
      const next = WORLDS[index + 1]
      if (next) expect(isWorldUnlocked(next, progress.best)).toBe(true)
    })
  })
})

describe('saved progress', () => {
  it('lets Piano buddy help 3 times a day, then asks you to come back tomorrow', () => {
    const morning = new Date(2026, 11, 30, 9)
    let progress = emptyProgress()
    expect(usesLeft(progress, morning)).toBe(3)
    for (let visit = 0; visit < 3; visit++) {
      const used = spendPianoBuddy(progress, morning)
      expect(used.allowed).toBe(true)
      progress = used.progress
    }
    expect(usesLeft(progress, morning)).toBe(0)
    expect(spendPianoBuddy(progress, morning).allowed).toBe(false)
    const tomorrow = new Date(2026, 11, 31, 9)
    expect(usesLeft(progress, tomorrow)).toBe(3)
    expect(spendPianoBuddy(progress, tomorrow).allowed).toBe(true)
  })

  it('tells you the next song and the song with the most missed notes', () => {
    const fresh = pianoAdvice(emptyProgress())
    expect(fresh.next.id).toBe('sakura')
    const missed = pianoAdvice({ ...emptyProgress(), misses: { sakura: [1, 2, 4] } })
    expect(missed.practice.id).toBe('sakura')
    expect(missed.practiceWhy).toContain('3 notes')
    expect(buddyReply(emptyProgress(), 'what should I play next')).toContain('Sakura Sakura')
    expect(buddyReply({ ...emptyProgress(), misses: { sakura: [1, 2, 4] } }, 'which song should I practise')).toContain('3 notes')
  })

  it('survives a round trip', () => {
    const { progress } = finishSong({ ...emptyProgress(), name: 'Mina' }, songById('fuji')!, perfectRun(55))
    const saved = { ...progress, resting: ['kon' as const], muted: true, universeSeen: true }
    expect(parseProgress(JSON.stringify(saved))).toEqual(saved)
    expect(parseProgress(JSON.stringify({ name: 'Mina' })).universeSeen).toBe(false)
  })

  it('sells shop instruments and lets a buddy switch to one they can learn', () => {
    const poor = buyInstrument({ ...emptyProgress(), points: 1000 }, 'piano')
    expect(poor).toBeNull()
    const bought = buyInstrument({ ...emptyProgress(), points: 45000 }, 'piano')!
    expect(bought.points).toBe(0)
    expect(bought.owned).toEqual(['piano'])
    expect(equipInstrument(bought, 'kon', 'piano').gear.kon).toBe('piano')
    expect(equipInstrument(bought, 'tako', 'piano').gear.tako).toBeUndefined()
    expect(new Set(arrange(SONGS[0], ['kon'], { kon: 'piano' }).map((event) => event.instrument)).has('piano')).toBe(true)
  })

  it.each([null, '', '{', 'null', '[]', '{"points":"9","best":{"sakura":{"stars":null}},"resting":"kon"}', '{"points":-5}'])(
    'starts fresh from %j', (raw) => expect(parseProgress(raw)).toEqual(emptyProgress()),
  )
})

describe('songs', () => {
  it('puts three songs in every world, and the last one is the monster', () => {
    expect(WORLDS).toHaveLength(30)
    expect(POP_SONGS).toHaveLength(30)
    for (const world of WORLDS) {
      expect(songsInWorld(world.id)).toHaveLength(3)
      expect(monsterOf(world.id)?.monster).toBe(true)
    }
  })

  it.each(ALL_SONGS.map((song) => [song.title, song] as const))('%s has full bars and matching chords', (_, song) => {
    const chordBeats = song.chords.reduce((sum, chord) => sum + chord.beats, 0)
    expect(song.lengthBeats).toBeCloseTo(chordBeats, 3)
    expect(song.lengthBeats % 4).toBeCloseTo(0, 3)
  })

  it('rejects typos in a melody', () => {
    expect(() => parseMelody('C4:1 H4:1')).toThrow('H4:1')
  })

  it('adds a part for each buddy in the band', () => {
    const parts = (band: Parameters<typeof arrange>[1]) => new Set(arrange(SONGS[0], band).map((event) => event.instrument))
    const alone = parts([])
    const extra = { flute: 'flute', shamisen: 'shamisen', mokkin: 'mokkin', taiko: 'don', koto: 'koto', suzu: 'suzu', shakuhachi: 'shakuhachi', biwa: 'biwa', kotori: 'kotori', kane: 'kane', piano: 'piano', violin: 'violin', harp: 'harp', guitar: 'guitar', trumpet: 'trumpet', cello: 'cello', accordion: 'accordion' } as const
    for (const buddy of BUDDIES) {
      expect(alone.has(extra[buddy.part])).toBe(false)
      expect(parts([buddy.id]).has(extra[buddy.part])).toBe(true)
    }
  })
})
