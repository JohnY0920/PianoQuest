export type Judgement = 'perfect' | 'ok' | 'wrong'

export const PERFECT_WINDOW = 0.08
export const OK_WINDOW = 0.18
export const POINTS: Record<Judgement, number> = { perfect: 100, ok: 50, wrong: 0 }

// Float subtraction puts a press exactly on the edge a hair outside it.
const EDGE = 1e-6

export interface TimedNote {
  time: number
  lane: number
  /** When a held note may be let go. Missing for taps. */
  end?: number
}

export interface Tally {
  perfect: number
  ok: number
  wrong: number
  points: number
  combo: number
  maxCombo: number
}

export interface Hit {
  judgement: Judgement
  index: number
}

export const emptyTally = (): Tally => ({ perfect: 0, ok: 0, wrong: 0, points: 0, combo: 0, maxCombo: 0 })

/**
 * Scores a play-through. A tap is judged once. A held note is judged when it
 * is pressed and again when it ends; missing the press costs only one Wrong.
 */
export class Judge {
  readonly results: (Judgement | undefined)[]
  tally: Tally = emptyTally()
  private readonly notes: readonly TimedNote[]
  /** The note each lane is holding right now. */
  private readonly holds = new Map<number, number>()
  private next = 0

  private readonly perfectWindow: number
  private readonly okWindow: number

  constructor(notes: readonly TimedNote[], windows = { perfect: PERFECT_WINDOW, ok: OK_WINDOW }) {
    this.notes = notes
    this.results = notes.map(() => undefined)
    this.perfectWindow = windows.perfect
    this.okWindow = windows.ok
  }

  /**
   * Returns null when no note is near, so tapping along between phrases costs
   * nothing. A press in the wrong lane uses up the nearest note; otherwise
   * mashing every key would score full points.
   */
  press(lane: number, time: number): Hit | null {
    let nearest = -1
    for (let i = this.next; i < this.notes.length; i++) {
      const note = this.notes[i]
      if (note.time - time > this.okWindow + EDGE) break
      if (this.results[i] || time - note.time > this.okWindow + EDGE) continue
      const distance = Math.abs(note.time - time)
      if (note.lane === lane) {
        if (note.end !== undefined) this.holds.set(lane, i)
        return this.record(i, distance <= this.perfectWindow + EDGE ? 'perfect' : 'ok')
      }
      if (nearest < 0 || distance < Math.abs(this.notes[nearest].time - time)) nearest = i
    }
    return nearest < 0 ? null : this.record(nearest, 'wrong')
  }

  /** Ends the hold in a lane, if there is one. Letting go too soon is Wrong. */
  release(lane: number, time: number): Hit | null {
    const index = this.holds.get(lane)
    if (index === undefined) return null
    this.holds.delete(lane)
    const early = this.notes[index].end! - time > this.okWindow + EDGE
    return this.record(index, early ? 'wrong' : 'perfect')
  }

  /** Settles everything time has passed by: untouched notes, and holds that reached their end. */
  sweep(time: number): Hit[] {
    const settled: Hit[] = []
    for (const [lane, index] of this.holds) {
      if (time >= this.notes[index].end!) {
        this.holds.delete(lane)
        settled.push(this.record(index, 'perfect'))
      }
    }
    while (this.next < this.notes.length) {
      const i = this.next
      if (!this.results[i]) {
        if (time - this.notes[i].time <= this.okWindow + EDGE) break
        settled.push(this.record(i, 'wrong'))
      }
      this.next++
    }
    return settled
  }

  isHolding(index: number) {
    return this.holds.get(this.notes[index].lane) === index
  }

  private record(index: number, judgement: Judgement): Hit {
    this.results[index] = judgement
    const combo = judgement === 'wrong' ? 0 : this.tally.combo + 1
    this.tally = {
      ...this.tally,
      [judgement]: this.tally[judgement] + 1,
      points: this.tally.points + POINTS[judgement],
      combo,
      maxCombo: Math.max(this.tally.maxCombo, combo),
    }
    return { judgement, index }
  }
}

/** Share of the possible points earned, from 0 to 1. */
export function accuracyFor(tally: Tally): number {
  const total = tally.perfect + tally.ok + tally.wrong
  return total === 0 ? 0 : tally.points / (total * POINTS.perfect)
}

/** Finishing always earns at least one star. */
export function starsFor(tally: Tally): 1 | 2 | 3 {
  const accuracy = accuracyFor(tally)
  if (accuracy >= 0.8) return 3
  return accuracy >= 0.5 ? 2 : 1
}
