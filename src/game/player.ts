import type { BuddyId } from '@/data/worlds'
import { arrange, type BandEvent } from './arrange'
import { audio } from './audio'
import type { ChartNote } from './chart'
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
 * Runs one play-through on the audio clock. Notes, scoring and band all read
 * time from here, and suspending the audio context pauses them together.
 */
export class SongPlayer {
  private readonly timing: Timing
  private readonly ctx: AudioContext
  private readonly bus: GainNode
  private readonly events: BandEvent[]
  private readonly origin: number
  private readonly timer: number
  private nextEvent = 0
  private nextClap = 0
  /** Song time minus wall time, in seconds. */
  private offset = -performance.now() / 1000
  private stopped = false

  constructor(song: Song, band: readonly BuddyId[]) {
    this.ctx = audio.start()
    this.bus = audio.createBus()
    this.timing = timingFor(song)
    this.events = arrange(song, band)
    this.origin = this.ctx.currentTime
    this.timer = window.setInterval(() => this.schedule(), 60)
    this.schedule()
  }

  /**
   * The point in the song the player is hearing at a wall-clock moment, in
   * seconds since the song screen opened. The audio clock advances in coarse,
   * uneven steps, so this follows the wall clock and only leans toward it.
   */
  now(at = performance.now()): number {
    const latency = this.ctx.outputLatency || this.ctx.baseLatency || 0
    const heard = this.ctx.currentTime - this.origin - latency
    const drift = heard - performance.now() / 1000 - this.offset
    const jumped = this.ctx.state !== 'running' || Math.abs(drift) > 0.06
    this.offset += drift * (jumped ? 1 : Math.abs(drift) > 0.015 ? 0.08 : 0.015)
    return at / 1000 + this.offset
  }

  pause() {
    void this.ctx.suspend()
  }

  resume() {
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
    const horizon = this.ctx.currentTime - this.origin + LOOKAHEAD_SECONDS
    while (this.nextClap < COUNT_IN_BEATS && this.timing.toSeconds(this.nextClap - COUNT_IN_BEATS) < horizon) {
      audio.clap(this.origin + this.timing.toSeconds(this.nextClap - COUNT_IN_BEATS), this.bus, this.nextClap === 0 ? 0.7 : 0.5)
      this.nextClap++
    }
    while (this.nextEvent < this.events.length && this.timing.toSeconds(this.events[this.nextEvent].beat) < horizon) {
      const event = this.events[this.nextEvent++]
      const at = this.origin + this.timing.toSeconds(event.beat)
      if (at >= this.ctx.currentTime - 0.05) audio.play(event, Math.max(at, this.ctx.currentTime), event.beats * this.timing.secondsPerBeat, this.bus)
    }
  }
}
