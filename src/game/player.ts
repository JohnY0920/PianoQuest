import type { Gear } from '@/data/shop'
import type { BuddyId } from '@/data/worlds'
import { arrange, type BandEvent } from './arrange'
import { audio } from './audio'
import type { ChartNote } from './chart'
import { SongClock } from './clock'
import type { TimedNote } from './judge'
import type { Song } from './songs'

const COUNT_IN_BEATS = 4
const SETTLE_SECONDS = 0.7
const LOOKAHEAD_SECONDS = 0.35
const RING_OUT_SECONDS = 1.6

/** When things happen in a song, in seconds since its screen opened. */
export function timingFor(song: Song) {
  const secondsPerBeat = 60 / song.bpm
  /** When the first beat of the melody lands. */
  const leadIn = SETTLE_SECONDS + COUNT_IN_BEATS * secondsPerBeat
  const toSeconds = (beat: number) => leadIn + beat * secondsPerBeat
  return { secondsPerBeat, leadIn, toSeconds, endsAt: toSeconds(song.lengthBeats) + RING_OUT_SECONDS }
}
export type Timing = ReturnType<typeof timingFor>

export const timeNotes = (chart: readonly ChartNote[], { toSeconds }: Timing): TimedNote[] =>
  chart.map(({ beat, lane, hold }) => ({ time: toSeconds(beat), lane, ...(hold > 0 && { end: toSeconds(beat + hold) }) }))

/**
 * Runs one play-through. Notes, scoring and band all read time from here.
 */
export class SongPlayer {
  private readonly timing: Timing
  private readonly ctx: AudioContext
  private readonly bus: GainNode
  private readonly events: BandEvent[]
  private readonly clock: SongClock
  private readonly timer: number
  private nextEvent = 0
  private nextClap = 0
  private stopped = false

  constructor(song: Song, band: readonly BuddyId[], gear: Gear = {}) {
    this.ctx = audio.start()
    this.bus = audio.createBus()
    this.timing = timingFor(song)
    this.events = arrange(song, band, gear)
    this.clock = new SongClock(this.ctx)
    this.timer = window.setInterval(() => this.schedule(), 60)
    this.schedule()
  }

  /** The point in the song the player is hearing at a wall-clock moment in milliseconds. */
  now(at = performance.now()): number {
    return this.clock.now(at / 1000)
  }

  pause() {
    this.clock.pause()
    void this.ctx.suspend()
  }

  resume() {
    this.clock.resume()
    void this.ctx.resume()
  }

  stop() {
    if (this.stopped) return
    this.stopped = true
    window.clearInterval(this.timer)
    this.bus.disconnect()
    void this.ctx.resume()
  }

  private schedule() {
    const { currentTime } = this.ctx
    const { origin } = this.clock
    const horizon = currentTime - origin + LOOKAHEAD_SECONDS
    const due = (time: number) => origin + time >= currentTime - 0.05
    while (this.nextClap < COUNT_IN_BEATS) {
      const time = this.timing.toSeconds(this.nextClap - COUNT_IN_BEATS)
      if (time >= horizon) break
      if (due(time)) audio.clap(origin + time, this.bus, this.nextClap === 0 ? 0.7 : 0.5)
      this.nextClap++
    }
    while (this.nextEvent < this.events.length) {
      const event = this.events[this.nextEvent]
      const time = this.timing.toSeconds(event.beat)
      if (time >= horizon) break
      if (due(time)) audio.play(event, Math.max(origin + time, currentTime), event.beats * this.timing.secondsPerBeat, this.bus)
      this.nextEvent++
    }
  }
}
