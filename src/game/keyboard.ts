export interface PianoKey {
  midi: number
  name: string
  black: boolean
  /** Computer-keyboard code that plays this key, as in KeyboardEvent.code. */
  code?: string
  /** What to print on the key for that code. */
  cap?: string
  /** Middle of the key, as a percentage of the keyboard's width. */
  center: number
}

export interface KeyLayout {
  whites: PianoKey[]
  blacks: PianoKey[]
  all: PianoKey[]
}

const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const WHITE_CODES = ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon']
/** The code above and between two white-key codes, by the index of the left one. */
const BLACK_CODES = ['KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP']
const MIN_WHITES = 8

const capFor = (code?: string) => (code === 'Semicolon' ? ';' : code?.slice(3))

export const isBlack = (midi: number) => NAMES[midi % 12].length === 2
export const keyName = (midi: number) => `${NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`

/** Builds the smallest keyboard of at least an octave that covers the given pitches. */
export function layoutKeys(pitches: readonly number[]): KeyLayout {
  let low = Math.min(...pitches)
  let high = Math.max(...pitches)
  if (isBlack(low)) low--
  if (isBlack(high)) high++

  const whitesIn = () => {
    const found: number[] = []
    for (let midi = low; midi <= high; midi++) if (!isBlack(midi)) found.push(midi)
    return found
  }
  while (whitesIn().length < MIN_WHITES) high += isBlack(high + 1) ? 2 : 1

  const whiteMidis = whitesIn()
  const whites = whiteMidis.map((midi, index): PianoKey => ({
    midi, name: keyName(midi), black: false, code: WHITE_CODES[index], cap: capFor(WHITE_CODES[index]),
    center: ((index + 0.5) / whiteMidis.length) * 100,
  }))
  const blacks = whiteMidis.flatMap((midi, index): PianoKey[] =>
    index < whiteMidis.length - 1 && isBlack(midi + 1)
      ? [{
          midi: midi + 1, name: keyName(midi + 1), black: true, code: BLACK_CODES[index], cap: capFor(BLACK_CODES[index]),
          center: ((index + 1) / whiteMidis.length) * 100,
        }]
      : [],
  )
  return { whites, blacks, all: [...whites, ...blacks] }
}
