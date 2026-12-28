export type Judgement = 'perfect' | 'ok' | 'wrong'

export const PERFECT_WINDOW = 0.08
export const OK_WINDOW = 0.18
export const POINTS: Record<Judgement, number> = { perfect: 100, ok: 50, wrong: 0 }

// Float subtraction puts a press exactly on the edge a hair outside it.
const EDGE = 1e-6

export interface TimedNote {
  time: number
  midi: number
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
  /** Index of the note this press used up. */
  index: number
}

export const emptyTally = (): Tally => ({ perfect: 0, ok: 0, wrong: 0, points: 0, combo: 0, maxCombo: 0 })

export class Judge {
  readonly results: (Judgement | undefined)[]
  tally: Tally = emptyTally()
  private readonly notes: readonly TimedNote[]
  private next = 0

  constructor(notes: readonly TimedNote[]) {
    this.notes = notes
    this.results = notes.map(() => undefined)
  }

  /**
   * Judges a key press. Returns null when no note is near the line, so
   * noodling between phrases costs nothing. A press on the wrong key uses up
   * the nearest note; otherwise mashing every key would score full points.
   */
  press(midi: number, time: number): Hit | null {
    let nearest = -1
    for (let i = this.next; i < this.notes.length; i++) {
      const note = this.notes[i]
      if (note.time - time > OK_WINDOW + EDGE) break
      if (this.results[i] || time - note.time > OK_WINDOW + EDGE) continue
      if (note.midi === midi) {
        const early = Math.abs(note.time - time)
        return this.record(i, early <= PERFECT_WINDOW + EDGE ? 'perfect' : 'ok')
      }
      if (nearest < 0 || Math.abs(note.time - time) < Math.abs(this.notes[nearest].time - time)) nearest = i
    }
    return nearest < 0 ? null : this.record(nearest, 'wrong')
  }

  /** Marks notes that passed the line untouched and returns their indexes. */
  sweep(time: number): number[] {
    const missed: number[] = []
    while (this.next < this.notes.length) {
      const i = this.next
      if (!this.results[i]) {
        if (time - this.notes[i].time <= OK_WINDOW + EDGE) break
        this.record(i, 'wrong')
        missed.push(i)
      }
      this.next++
    }
    return missed
  }

  get finished() {
    return this.next >= this.notes.length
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

/** Finishing always earns at least one star. */
export function starsFor(tally: Tally): 1 | 2 | 3 {
  const total = tally.perfect + tally.ok + tally.wrong
  const share = total === 0 ? 0 : tally.points / (total * POINTS.perfect)
  if (share >= 0.8) return 3
  return share >= 0.5 ? 2 : 1
}
