import { describe, expect, it } from 'vitest'
import { WORLDS } from '@/data/worlds'
import { buildChart } from './chart'
import { SongClock } from './clock'
import { timeNotes, timingFor } from './player'
import { splitRoll } from './roll'
import { SONGS } from './songs'

function setUp() {
  const audio = { currentTime: 5, outputLatency: 0, baseLatency: 0 }
  let wall = 100
  const clock = new SongClock(audio, () => wall)
  /** Lets time pass one frame at a time. */
  const run = (seconds: number, sound: boolean) => {
    for (let i = 0; i < Math.round(seconds * 50); i++) {
      wall += 0.02
      if (sound) audio.currentTime += 0.02
      clock.now()
    }
  }
  return { audio, clock, run }
}

describe('song clock', () => {
  it('follows the audio clock', () => {
    const { clock, run } = setUp()
    run(10, true)
    expect(clock.now()).toBeCloseTo(10, 2)
  })

  it('keeps going when sound never starts', () => {
    const { clock, run } = setUp()
    run(10, false)
    expect(clock.now()).toBeGreaterThan(9.5)
  })

  it('never jumps when sound stops and comes back, and lines the band up again', () => {
    const { audio, clock, run } = setUp()
    run(3, true)
    let last = clock.now()
    for (const sound of [false, true]) {
      for (let i = 0; i < 100; i++) {
        run(0.02, sound)
        expect(clock.now()).toBeGreaterThanOrEqual(last - 1e-9)
        expect(clock.now() - last).toBeLessThan(0.05)
        last = clock.now()
      }
    }
    expect(audio.currentTime - clock.origin).toBeCloseTo(clock.now(), 2)
  })

  it.each([true, false])('stands still while paused (sound: %s)', (sound) => {
    const { clock, run } = setUp()
    run(4, sound)
    const before = clock.now()
    clock.pause()
    run(30, false)
    expect(clock.now()).toBeCloseTo(before, 5)
    clock.resume()
    run(2, sound)
    expect(clock.now()).toBeGreaterThan(before + 1.6)
    expect(clock.now()).toBeLessThan(before + 2.1)
  })
})

describe('piano roll', () => {
  it.each(SONGS)('keeps every note of $title, in sections one screen tall', (song) => {
    const fallSeconds = song.world === 'pop' ? 1.7 : WORLDS.find(({ id }) => id === song.world)!.fallSeconds
    const notes = timeNotes(buildChart(song), timingFor(song))
    const sections = splitRoll(notes, [timingFor(song).leadIn], fallSeconds)
    expect(sections.flatMap((section) => section.notes.map(({ index }) => index))).toEqual(notes.map((_, index) => index))
    sections.forEach((section, i) => {
      for (const { note } of section.notes) {
        expect(note.time).toBeGreaterThanOrEqual(i * fallSeconds)
        expect(note.time).toBeLessThan((i + 1) * fallSeconds)
        expect(section.until).toBeGreaterThanOrEqual(note.end ?? note.time)
      }
    })
  })
})
