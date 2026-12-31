import type { PlayPart } from '@/data/shop'
import { buddyById, type BuddyId } from '@/data/worlds'
import type { BandEvent } from './arrange'

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

/** Every sound in the game, synthesized with Web Audio. */
export class AudioEngine {
  private ctx?: AudioContext
  private master!: GainNode
  private room!: ConvolverNode
  private noise!: AudioBuffer
  private pianoWave!: PeriodicWave
  private readonly plucks = new Map<string, AudioBuffer>()
  private muted = false

  /** Creates and resumes audio. Browsers require the first call to come from a click or key press. */
  start(): AudioContext {
    if (!this.ctx) {
      const ctx = new AudioContext({ latencyHint: 'interactive' })
      this.ctx = ctx
      const limiter = ctx.createDynamicsCompressor()
      limiter.threshold.value = -14
      limiter.ratio.value = 5
      // The compressor adds make-up gain, which clips when the whole band plays.
      const output = ctx.createGain()
      output.gain.value = 0.62
      limiter.connect(output).connect(ctx.destination)
      this.master = ctx.createGain()
      this.master.gain.value = this.muted ? 0 : 0.8
      this.master.connect(limiter)

      this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
      const samples = this.noise.getChannelData(0)
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1

      const tail = ctx.createBuffer(2, ctx.sampleRate * 1.4, ctx.sampleRate)
      for (let channel = 0; channel < 2; channel++) {
        const data = tail.getChannelData(channel)
        for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3.5
      }
      this.room = ctx.createConvolver()
      this.room.buffer = tail
      const wet = ctx.createGain()
      wet.gain.value = 0.16
      this.room.connect(wet).connect(this.master)

      const partials = new Float32Array([0, 1, 0.45, 0.22, 0.14, 0.07, 0.05, 0.03, 0.02])
      this.pianoWave = ctx.createPeriodicWave(new Float32Array(partials.length), partials)
    }
    void this.ctx.resume()
    return this.ctx
  }

  setMuted(muted: boolean) {
    this.muted = muted
    if (this.ctx) this.master.gain.setTargetAtTime(muted ? 0 : 0.8, this.ctx.currentTime, 0.02)
  }

  /** A separate output for one song, so quitting can silence everything it queued. */
  createBus(): GainNode {
    const bus = this.start().createGain()
    bus.connect(this.master)
    bus.connect(this.room)
    return bus
  }

  piano(midi: number, level = 1) {
    const ctx = this.start()
    const at = ctx.currentTime
    const length = Math.max(0.9, 2.6 - (midi - 48) * 0.03)
    const env = this.envelope(at, 0.004, 0.42 * level, length)
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(Math.min(9000, hz(midi) * 9), at)
    filter.frequency.exponentialRampToValueAtTime(hz(midi) * 2.5, at + length * 0.6)
    filter.connect(env)
    this.toRoom(env)
    for (const detune of [-3, 3]) {
      const osc = ctx.createOscillator()
      osc.setPeriodicWave(this.pianoWave)
      osc.frequency.value = hz(midi)
      osc.detune.value = detune
      osc.connect(filter)
      osc.start(at)
      osc.stop(at + length)
    }
    this.burst(at, 0.02, 2400, 0.05 * level, this.master)
  }

  /** The drum tap under a good hit. */
  tap(perfect: boolean) {
    const at = this.start().currentTime
    if (perfect) this.don(at, 0.4, this.master)
    else this.ka(at, 0.35, this.master)
  }

  /** A pair of wooden clappers, used to count in. */
  clap(at: number, out: AudioNode, level = 0.6) {
    for (const [frequency, share] of [[1850, 1], [2680, 0.5]]) this.tone('triangle', frequency, at, 0.12, level * share, out)
    this.burst(at, 0.03, 3000, level * 0.4, out)
  }

  play(event: BandEvent, at: number, seconds: number, out: AudioNode) {
    const { instrument, midi, level } = event
    switch (instrument) {
      case 'bass': return this.tone('triangle', hz(midi), at, Math.max(0.3, seconds), 0.34 * level, out)
      case 'pad': return this.swell(midi, at, seconds, 0.055 * level, out)
      case 'wood': return this.tone('sine', 980, at, 0.07, 0.2 * level, out)
      case 'flute': return this.flute(midi, at, seconds, 0.15 * level, out)
      case 'shamisen': return this.pluck(midi, at, 'bright', 0.5 * level, out)
      case 'koto': return this.pluck(midi, at, 'long', 0.42 * level, out)
      case 'mokkin':
        this.tone('sine', hz(midi), at, 0.28, 0.24 * level, out)
        return this.tone('sine', hz(midi) * 3.93, at, 0.06, 0.1 * level, out)
      case 'don': return this.don(at, 0.75 * level, out)
      case 'ka': return this.ka(at, 0.5 * level, out)
      case 'suzu': return this.tone('sine', hz(midi) * 2, at, 0.35, 0.16 * level, out)
      case 'shakuhachi': return this.flute(midi, at, seconds, 0.13 * level, out)
      case 'biwa': return this.pluck(midi, at, 'bright', 0.46 * level, out)
      case 'kotori': return this.flute(midi, at, Math.min(seconds, 0.4), 0.12 * level, out)
      case 'kane':
        this.tone('sine', hz(midi), at, 0.7, 0.2 * level, out)
        return this.tone('sine', hz(midi) * 2.7, at, 0.4, 0.08 * level, out)
      case 'piano': return this.pianoNote(midi, at, seconds, 0.28 * level, out)
      case 'recorder': return this.flute(midi, at, seconds, 0.14 * level, out)
      case 'violin': return this.swell(midi, at, seconds, 0.12 * level, out)
      case 'harp': return this.pluck(midi, at, 'long', 0.4 * level, out)
      case 'guitar': return this.pluck(midi, at, 'bright', 0.48 * level, out)
      case 'trumpet': return this.tone('square', hz(midi), at, Math.max(0.16, seconds), 0.08 * level, out)
      case 'cello': return this.tone('triangle', hz(midi), at, Math.max(0.3, seconds), 0.22 * level, out)
      case 'accordion':
        this.tone('sawtooth', hz(midi), at, Math.max(0.2, seconds), 0.07 * level, out)
        return this.tone('sawtooth', hz(midi) * 1.005, at, Math.max(0.2, seconds), 0.05 * level, out)
    }
  }

  /** A short solo for the buddies screen. */
  solo(buddy: BuddyId, part: PlayPart = buddyById(buddy).part) {
    const at = this.start().currentTime + 0.02
    const phrase = [69, 72, 76, 74, 72, 69]
    if (part === 'taiko' || part === 'kane') {
      const hit = part === 'taiko' ? 'don' : part
      for (const beat of [0, 1, 1.5, 2, 2.5, 3]) {
        this.play({ beat, beats: 1, instrument: hit, midi: 72, level: 1 }, at + beat * 0.24, 0.24, this.master)
      }
      return
    }
    const instrument = part
    phrase.forEach((midi, step) => {
      const pitch = midi + (part === 'flute' || part === 'mokkin' || part === 'recorder' ? 12 : part === 'shamisen' || part === 'cello' ? -12 : 0)
      this.play({ beat: step, beats: 1, instrument, midi: pitch, level: 1.3 }, at + step * 0.19, 0.18, this.master)
    })
  }

  hearShop(part: PlayPart) {
    const at = this.start().currentTime + 0.02
    ;[72, 76, 79, 76].forEach((midi, step) => {
      this.play({ beat: step, beats: 1, instrument: part as BandEvent['instrument'], midi, level: 1.2 }, at + step * 0.2, 0.18, this.master)
    })
  }

  private pianoNote(midi: number, at: number, seconds: number, level: number, out: AudioNode) {
    const length = Math.max(0.2, seconds)
    const osc = this.ctx!.createOscillator()
    osc.setPeriodicWave(this.pianoWave)
    osc.frequency.value = hz(midi)
    osc.connect(this.envelope(at, 0.004, level, length)).connect(out)
    osc.start(at)
    osc.stop(at + length)
  }

  fanfare(big: boolean) {
    const at = this.start().currentTime + 0.02
    const notes = big ? [67, 72, 76, 79, 84] : [72, 76, 79]
    notes.forEach((midi, step) => this.pluck(midi, at + step * 0.1, 'long', 0.5, this.master))
    this.don(at, 0.8, this.master)
    if (big) this.don(at + notes.length * 0.1, 1, this.master)
  }

  private toRoom(node: AudioNode) {
    node.connect(this.master)
    node.connect(this.room)
  }

  private envelope(at: number, attack: number, peak: number, length: number): GainNode {
    const gain = this.ctx!.createGain()
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), at + attack)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
    return gain
  }

  private tone(type: OscillatorType, frequency: number, at: number, length: number, peak: number, out: AudioNode) {
    const osc = this.ctx!.createOscillator()
    osc.type = type
    osc.frequency.value = frequency
    osc.connect(this.envelope(at, 0.005, peak, length)).connect(out)
    osc.start(at)
    osc.stop(at + length)
  }

  private burst(at: number, length: number, frequency: number, peak: number, out: AudioNode) {
    const source = this.ctx!.createBufferSource()
    source.buffer = this.noise
    const filter = this.ctx!.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = frequency
    source.connect(filter).connect(this.envelope(at, 0.001, peak, length)).connect(out)
    source.start(at, Math.random() * 0.5, length)
  }

  private don(at: number, level: number, out: AudioNode) {
    const osc = this.ctx!.createOscillator()
    osc.frequency.setValueAtTime(150, at)
    osc.frequency.exponentialRampToValueAtTime(62, at + 0.16)
    osc.connect(this.envelope(at, 0.003, level, 0.42)).connect(out)
    osc.start(at)
    osc.stop(at + 0.42)
    this.burst(at, 0.05, 500, level * 0.5, out)
  }

  private ka(at: number, level: number, out: AudioNode) {
    this.tone('triangle', 760, at, 0.07, level * 0.6, out)
    this.burst(at, 0.05, 2100, level * 0.8, out)
  }

  private swell(midi: number, at: number, seconds: number, peak: number, out: AudioNode) {
    const osc = this.ctx!.createOscillator()
    osc.type = 'triangle'
    osc.frequency.value = hz(midi)
    const gain = this.ctx!.createGain()
    gain.gain.setValueAtTime(0, at)
    gain.gain.linearRampToValueAtTime(peak, at + 0.09)
    gain.gain.setValueAtTime(peak, at + Math.max(0.1, seconds - 0.12))
    gain.gain.linearRampToValueAtTime(0, at + seconds + 0.1)
    osc.connect(gain).connect(out)
    osc.start(at)
    osc.stop(at + seconds + 0.12)
  }

  private flute(midi: number, at: number, seconds: number, peak: number, out: AudioNode) {
    const ctx = this.ctx!
    const length = Math.max(0.12, seconds)
    const osc = ctx.createOscillator()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(hz(midi) * 0.985, at)
    osc.frequency.linearRampToValueAtTime(hz(midi), at + 0.05)
    const vibrato = ctx.createOscillator()
    vibrato.frequency.value = 5.4
    const depth = ctx.createGain()
    depth.gain.setValueAtTime(0, at)
    depth.gain.linearRampToValueAtTime(9, at + Math.min(0.4, length))
    vibrato.connect(depth).connect(osc.detune)
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0, at)
    gain.gain.linearRampToValueAtTime(peak, at + 0.035)
    gain.gain.setValueAtTime(peak, at + length * 0.75)
    gain.gain.linearRampToValueAtTime(0, at + length)
    osc.connect(gain).connect(out)
    for (const node of [osc, vibrato]) {
      node.start(at)
      node.stop(at + length + 0.02)
    }
    this.burst(at, Math.min(0.12, length), hz(midi) * 2, peak * 0.35, out)
  }

  private pluck(midi: number, at: number, style: 'bright' | 'long', level: number, out: AudioNode) {
    const source = this.ctx!.createBufferSource()
    source.buffer = this.pluckBuffer(midi, style)
    const gain = this.ctx!.createGain()
    gain.gain.value = level
    source.connect(gain).connect(out)
    source.start(at)
  }

  /** Karplus-Strong string: noise circulating through a short, slightly lossy loop. */
  private pluckBuffer(midi: number, style: 'bright' | 'long'): AudioBuffer {
    const id = `${style}${midi}`
    const cached = this.plucks.get(id)
    if (cached) return cached
    const rate = this.ctx!.sampleRate
    const seconds = style === 'long' ? 1.8 : 0.5
    const buffer = this.ctx!.createBuffer(1, Math.floor(rate * seconds), rate)
    const data = buffer.getChannelData(0)
    const period = Math.max(2, Math.round(rate / hz(midi)))
    const loss = style === 'long' ? 0.997 : 0.982
    const smooth = style === 'long' ? 0.5 : 0.25
    let peak = 0
    for (let i = 0; i < data.length; i++) {
      data[i] = i < period
        ? Math.random() * 2 - 1
        : loss * ((1 - smooth) * data[i - period] + smooth * data[Math.max(0, i - period - 1)])
      peak = Math.max(peak, Math.abs(data[i]))
    }
    const fade = Math.floor(rate * 0.05)
    for (let i = 0; i < data.length; i++) data[i] = (data[i] / peak) * 0.6 * Math.min(1, (data.length - i) / fade)
    this.plucks.set(id, buffer)
    return buffer
  }
}

export const audio = new AudioEngine()
