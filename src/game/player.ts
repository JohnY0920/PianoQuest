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

/**
 * Runs one play-through on the audio clock. Notes, scoring and band all read
 * time from here, and suspending the audio context pauses them together.
 */
export class SongPlayer {
  readonly notes: TimedNote[]
  readonly secondsPerBeat: number
  /** When the first beat of the melody lands. */
  readonly leadIn: number
  readonly endsAt: number
  private readonly ctx: AudioContext
  private readonly bus: GainNode
  private readonly events: BandEvent[]
  private readonly origin: number
  private readonly timer: number
  private nextEvent = 0
  private nextClap = 0
  private smoothed = 0
  private smoothedAt = performance.now()
  private stopped = false

  constructor(song: Song, chart: readonly ChartNote[], band: readonly BuddyId[]) {
    this.ctx = audio.start()
    this.bus = audio.createBus()
    this.secondsPerBeat = 60 / song.bpm
    this.leadIn = SETTLE_SECONDS + COUNT_IN_BEATS * this.secondsPerBeat
    this.notes = chart.map(({ beat, lane, hold }) => ({
      time: this.toSeconds(beat),
      lane,
      ...(hold > 0 && { end: this.toSeconds(beat + hold) }),
    }))
    this.endsAt = this.toSeconds(song.lengthBeats) + RING_OUT_SECONDS
    this.events = arrange(song, band)
    this.origin = this.ctx.currentTime
    this.timer = window.setInterval(() => this.schedule(), 60)
    this.schedule()
  }

  /** The moment the player is hearing right now, in seconds since the song screen opened. */
  now(): number {
    const latency = this.ctx.outputLatency || this.ctx.baseLatency || 0
    const heard = this.ctx.currentTime - this.origin - latency
    // The audio clock advances in coarse steps, so glide between them to keep notes from stuttering.
    const wall = performance.now()
    if (this.ctx.state === 'running') this.smoothed += (wall - this.smoothedAt) / 1000
    this.smoothedAt = wall
    const drift = heard - this.smoothed
    this.smoothed += Math.abs(drift) > 0.06 ? drift : drift * 0.08
    return this.smoothed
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

  private toSeconds(beat: number) {
    return this.leadIn + beat * this.secondsPerBeat
  }

  private schedule() {
    const horizon = this.ctx.currentTime - this.origin + LOOKAHEAD_SECONDS
    while (this.nextClap < COUNT_IN_BEATS && this.toSeconds(this.nextClap - COUNT_IN_BEATS) < horizon) {
      audio.clap(this.origin + this.toSeconds(this.nextClap - COUNT_IN_BEATS), this.bus, this.nextClap === 0 ? 0.7 : 0.5)
      this.nextClap++
    }
    while (this.nextEvent < this.events.length && this.toSeconds(this.events[this.nextEvent].beat) < horizon) {
      const event = this.events[this.nextEvent++]
      const at = this.origin + this.toSeconds(event.beat)
      if (at >= this.ctx.currentTime - 0.05) audio.play(event, Math.max(at, this.ctx.currentTime), event.beats * this.secondsPerBeat, this.bus)
    }
  }
}
