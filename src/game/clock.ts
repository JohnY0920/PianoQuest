type AudioClock = Pick<AudioContext, 'currentTime' | 'outputLatency' | 'baseLatency'>

/** Normal pause between two steps of the audio clock, at most, in seconds. */
const STEP_SECONDS = 0.05
/** How long the audio clock may stand still before the song goes on without it, in seconds. */
const STALL_SECONDS = 0.15

/**
 * Where a song is, in seconds since its screen opened. It follows the audio
 * clock so the blocks match what the player hears. When sound can't start or
 * stops, it carries on by the wall clock, so the blocks always keep falling.
 */
export class SongClock {
  /** The audio time at which the song started. */
  origin: number
  private readonly audio: AudioClock
  private readonly wall: () => number
  /** Song time minus wall time. */
  private offset: number
  private lastAudio: number
  private lastMoved: number
  private silent = false
  private pausedAt: number | null = null

  constructor(audio: AudioClock, wall = () => performance.now() / 1000) {
    this.audio = audio
    this.wall = wall
    this.origin = this.lastAudio = audio.currentTime
    this.lastMoved = wall()
    this.offset = -this.lastMoved
  }

  /** The point in the song the player is hearing at a wall-clock moment. */
  now(at = this.wall()): number {
    if (this.pausedAt !== null) return this.pausedAt
    const wall = this.wall()
    const latency = this.audio.outputLatency || this.audio.baseLatency || 0
    const audioTime = this.audio.currentTime

    if (audioTime !== this.lastAudio) {
      this.lastAudio = audioTime
      this.lastMoved = wall
      if (this.silent) {
        this.silent = false
        this.origin = audioTime - latency - (wall + this.offset)
      }
    } else if (wall - this.lastMoved > STALL_SECONDS) this.silent = true

    if (!this.silent && wall - this.lastMoved < STEP_SECONDS) {
      // The audio clock advances in coarse, uneven steps, so lean toward it instead of copying it.
      const drift = audioTime - this.origin - latency - wall - this.offset
      this.offset += drift * (Math.abs(drift) > 0.06 ? 1 : Math.abs(drift) > 0.015 ? 0.08 : 0.015)
    }
    return at + this.offset
  }

  pause() {
    this.pausedAt = this.now()
  }

  resume() {
    if (this.pausedAt === null) return
    this.lastMoved = this.wall()
    this.offset = this.pausedAt - this.lastMoved
    this.pausedAt = null
  }
}
