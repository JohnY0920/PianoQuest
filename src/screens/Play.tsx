import { cn } from 'cn'
import { PauseIcon } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Monster } from '@/components/art/Monster'
import { Scenery } from '@/components/art/Scenery'
import { FallingNotes } from '@/components/FallingNotes'
import { KeyPad } from '@/components/KeyPad'
import { Band, LevelBar, Particles } from '@/components/shared'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import type { Gear } from '@/data/shop'
import { worldById, type Buddy } from '@/data/worlds'
import { audio } from '@/game/audio'
import { buildChart, KEY_COUNT, LANES, type Difficulty, type Lane } from '@/game/chart'
import { emptyTally, Judge, type Hit, type Judgement, type Tally } from '@/game/judge'
import { SongPlayer, timeNotes, timingFor } from '@/game/player'
import { levelFor } from '@/game/progress'
import { moveRoll, splitRoll } from '@/game/roll'
import type { Song } from '@/game/songs'
import { formatPoints } from '@/lib/utils'

/** Height of the rope the blocks land on, in pixels. */
const ROPE = 14
const BEATS_PER_BAR = 4
const FEEDBACK: Record<Judgement, { text: string; japanese: string; className: string }> = {
  perfect: { text: 'Perfect!', japanese: 'かんぺき', className: 'text-[#ffd84d]' },
  ok: { text: 'OK', japanese: 'いいね', className: 'text-[#a9ecc0]' },
  wrong: { text: 'Wrong', japanese: 'あれれ', className: 'text-[#d3c8ee]' },
}

const laneCenter = (lane: number, keys: number) => `${((lane + 0.5) / keys) * 100}%`
const POP_FALL = { easy: 2.2, medium: 1.7, hard: 1.25 }

function prepare(song: Song, difficulty: Difficulty) {
  const fallSeconds = song.world === 'pop' ? POP_FALL[difficulty] : worldById(song.world).fallSeconds
  const chart = buildChart(song, difficulty)
  const timing = timingFor(song)
  const notes = timeNotes(chart, timing)
  const bars = Array.from({ length: Math.ceil(song.lengthBeats / BEATS_PER_BAR) + 1 }, (_, bar) => timing.toSeconds(bar * BEATS_PER_BAR))
  return { fallSeconds, chart, timing, notes, sections: splitRoll(notes, bars, fallSeconds) }
}

function markBlock(roll: HTMLElement, index: number, state: 'hit' | 'holding' | 'missed') {
  roll.querySelector<HTMLElement>(`[data-index="${index}"]`)!.dataset.state = state
}

interface PlayProps {
  song: Song
  difficulty: Difficulty
  band: Buddy[]
  gear: Gear
  /** Points the player had before this song. */
  startPoints: number
  /** Shown before the first note, for new players and new keys. */
  hint: string | null
  onFinish: (tally: Tally, misses: number[]) => void
  onRestart: () => void
  onLeave: () => void
  onHome: () => void
}

export function Play({ song, difficulty, band: initialBand, gear, startPoints, hint, onFinish, onRestart, onLeave, onHome }: PlayProps) {
  const keys = KEY_COUNT
  const lanes = LANES
  const [band] = useState(initialBand)
  const { fallSeconds, chart, timing, notes, sections } = useMemo(() => prepare(song, difficulty), [song, difficulty])
  const leftBand = useMemo(() => band.slice(0, 2), [band])
  const rightBand = useMemo(() => band.slice(2), [band])

  const [tally, setTally] = useState<Tally>(emptyTally)
  const [pops, setPops] = useState<{ id: number; judgement: Judgement; lane: number }[]>([])
  const [started, setStarted] = useState(false)
  const [paused, setPaused] = useState(false)

  const game = useRef<{ player: SongPlayer; judge: Judge } | null>(null)
  const pausedRef = useRef(false)
  const popId = useRef(0)
  const roll = useRef<HTMLDivElement>(null)
  const rope = useRef<HTMLDivElement>(null)
  const combo = useRef<HTMLDivElement>(null)
  const beams = useRef<(HTMLDivElement | null)[]>([])
  const finish = useRef(onFinish)
  useEffect(() => {
    finish.current = onFinish
  }, [onFinish])

  /** Shows one judgement: the word floats up, and the note lights up or fades. */
  const show = useCallback(({ judgement, index }: Hit, judge: Judge, lane: number) => {
    setPops((current) => [...current.filter((pop) => pop.lane !== lane), { id: popId.current++, judgement, lane }])
    setTally(judge.tally)
    markBlock(roll.current!, index, judgement === 'wrong' ? 'missed' : judge.isHolding(index) ? 'holding' : 'hit')
  }, [setPops])

  useEffect(() => {
    const player = new SongPlayer(song, band.map((buddy) => buddy.id), gear)
    const judge = new Judge(notes)
    game.current = { player, judge }
    let frame = 0

    const tick = (frameTime: number) => {
      frame = requestAnimationFrame(tick)
      if (pausedRef.current) return
      const now = player.now(frameTime)
      for (const hit of judge.sweep(now)) show(hit, judge, notes[hit.index].lane)

      moveRoll(roll.current!, sections, now, fallSeconds)

      const beat = (now - timing.leadIn) / timing.secondsPerBeat
      const pulse = beat < -BEATS_PER_BAR ? 0 : (1 - (beat - Math.floor(beat))) ** 3
      rope.current!.style.transform = `scaleY(${(1 + pulse * 0.5).toFixed(3)})`
      if (combo.current) combo.current.style.transform = `scale(${(1 + pulse * 0.07).toFixed(3)})`
      setStarted(now > timing.leadIn - 0.4)

      if (now >= timing.endsAt) {
        cancelAnimationFrame(frame)
        finish.current(judge.tally, judge.results.flatMap((result, index) => result === 'wrong' ? [index] : []))
      }
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      player.stop()
      game.current = null
    }
  }, [song, notes, sections, timing, fallSeconds, band, gear, show])

  const setPause = useCallback((value: boolean) => {
    pausedRef.current = value
    setPaused(value)
    if (value) {
      game.current?.player.pause()
      for (const beam of beams.current) delete beam?.dataset.lit
    } else game.current?.player.resume()
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !pausedRef.current) setPause(true)
    }
    const onHide = () => {
      if (document.hidden) setPause(true)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [setPause])

  const press = useCallback((lane: Lane) => {
    if (!game.current || pausedRef.current) return
    const { player, judge } = game.current
    beams.current[lane]!.dataset.lit = 'true'
    const hit = judge.press(lane, player.now())
    const midi = hit && hit.judgement !== 'wrong' ? chart[hit.index].midi : null
    if (midi !== null) audio.piano(midi)
    audio.tap(hit !== null && hit.judgement !== 'wrong')
    if (hit) show(hit, judge, lane)
  }, [chart, show])

  const release = useCallback((lane: Lane) => {
    if (!game.current || pausedRef.current) return
    const { player, judge } = game.current
    delete beams.current[lane]!.dataset.lit
    const hit = judge.release(lane, player.now())
    if (hit) show(hit, judge, lane)
  }, [show])

  const points = startPoints + tally.points
  const levelsGained = levelFor(points) - levelFor(startPoints)
  const beatSeconds = 60 / song.bpm

  return (
    <main className="relative isolate flex h-dvh min-h-[17rem] flex-col items-center overflow-hidden">
      <Scenery world={song.world} className="absolute inset-0 -z-10 size-full" />
      <Particles world={song.world} />

      <header className="relative z-20 w-full border-b-[3px] border-ink bg-paper">
        <div className="mx-auto grid max-w-4xl grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1.5 px-3 py-2.5 short:flex short:py-1">
          <Button variant="secondary" size="icon" aria-label="Pause" onClick={() => setPause(true)}><PauseIcon className="fill-current" /></Button>
          <h1 className="min-w-0 font-heading text-base leading-tight sm:text-xl">
            {song.title}
            {song.japanese && <span lang="ja" className="block text-sm text-primary sm:ml-2 sm:inline sm:text-base">{song.japanese}</span>}
          </h1>
          <p className="text-right font-heading text-2xl leading-none tabular-nums sm:text-3xl short:order-last" data-testid="points">
            {formatPoints(tally.points)}<span className="ml-1 text-sm">points</span>
          </p>
          <LevelBar points={points} compact className="col-span-3 short:flex-1" />
        </div>
      </header>

      {song.monster && (
        <div className="pointer-events-none absolute top-[4.6rem] right-2 z-30 flex flex-col items-center short:top-12">
          <Monster world={song.world} className="h-[clamp(4.5rem,12vh,7.5rem)] w-auto drop-shadow" />
          <p className="rounded-full border-[3px] border-ink bg-paper px-2 font-heading text-sm">Monster</p>
        </div>
      )}

      <Band buddies={band} gear={gear} beatSeconds={beatSeconds} paused={paused} className="relative z-10 -mb-1.5 h-[clamp(4.25rem,12vh,8rem)] w-full max-w-3xl shrink-0 pt-2 lg:hidden short:hidden" />

      <div className="flex min-h-0 w-full flex-1 items-end justify-center">
        <Band buddies={leftBand} gear={gear} beatSeconds={beatSeconds} paused={paused} className="hidden h-[min(11vw,24vh)] min-w-0 flex-1 pb-4 lg:flex short:hidden" />

        <div className="relative flex h-full w-full max-w-md flex-col px-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-0 short:max-w-xl short:pt-1.5">
          <div className="relative min-h-0 flex-1 rounded-t-2xl border-[3px] border-b-0 border-ink bg-[#3a2140]/90 lg:rounded-t-none lg:border-t-0">
            <div className="absolute inset-0 overflow-hidden rounded-t-xl lg:rounded-none">
              {lanes.map(({ key, color }, lane) => (
                <div key={key} aria-hidden="true" className="absolute inset-y-0 border-white/15 not-first:border-l-2" style={{ left: `${(lane / keys) * 100}%`, width: `${100 / keys}%` }}>
                  <div
                    ref={(element) => {
                      beams.current[lane] = element
                    }}
                    className="absolute inset-0 opacity-0 transition-opacity duration-150 data-lit:opacity-60 data-lit:duration-0"
                    style={{ background: `linear-gradient(to top, ${color}, transparent 75%)` }}
                  />
                </div>
              ))}
              {tally.combo >= 5 && (
                <div ref={combo} className="combo pointer-events-none absolute inset-x-0 top-[24%] text-center font-heading text-white/85">
                  <p className="text-6xl leading-none tabular-nums short:text-4xl" data-testid="combo">{tally.combo}</p>
                  <p className="text-lg">combo</p>
                </div>
              )}
              <FallingNotes ref={roll} notes={notes} sections={sections} keys={keys} fallSeconds={fallSeconds} floor={ROPE} />
              <div ref={rope} aria-hidden="true" data-rope className="rope absolute inset-x-0 bottom-0" style={{ height: ROPE }} />
            </div>

            {!started && (
              <p className="sticker absolute top-1/4 left-1/2 w-max max-w-[92%] -translate-x-1/2 rounded-2xl bg-white px-5 py-3 text-center font-heading text-lg leading-snug">
                {hint ?? 'Ready…'}
              </p>
            )}
            {levelsGained > 0 && (
              <p key={levelsGained} role="status" className="sticker absolute top-3 left-1/2 z-30 -ml-24 w-48 rounded-2xl bg-gold py-2 text-center font-heading text-2xl [animation:stamp_0.5s_both,fade-out_0.4s_2.2s_forwards]">
                Level up!
              </p>
            )}
            {pops.map(({ id, judgement, lane }) => (
              <div key={id} aria-hidden="true" className="pointer-events-none absolute z-20" style={{ left: `clamp(2.5rem, ${laneCenter(lane, keys)}, 100% - 2.5rem)`, bottom: ROPE + 14 }}>
                <div
                  data-feedback={judgement}
                  className={cn('feedback logo absolute bottom-2 text-center text-lg whitespace-nowrap sm:text-2xl', FEEDBACK[judgement].className)}
                  onAnimationEnd={() => setPops((current) => current.filter((entry) => entry.id !== id))}
                >
                  {FEEDBACK[judgement].text}
                  <span lang="ja" className="block text-[0.5em]">{FEEDBACK[judgement].japanese}</span>
                </div>
              </div>
            ))}
            {pops.filter((entry) => entry.judgement !== 'wrong').map(({ id, judgement, lane }) => (
              <div key={id} aria-hidden="true" className={cn('burst pointer-events-none absolute size-24 rounded-full border-[8px]', judgement === 'perfect' ? 'border-gold' : 'border-[#7fcf9b]')} style={{ left: laneCenter(lane, keys), bottom: ROPE }} />
            ))}
          </div>
          <KeyPad keys={keys} onPress={press} onRelease={release} disabled={paused} className="h-[clamp(7rem,20vh,10.5rem)] shrink-0 short:h-[clamp(5rem,28dvh,7rem)]" />
        </div>

        <Band buddies={rightBand} gear={gear} pia={false} beatSeconds={beatSeconds} paused={paused} className="hidden h-[min(11vw,24vh)] min-w-0 flex-1 pb-4 lg:flex short:hidden" />
      </div>

      <Dialog open={paused} onOpenChange={(open) => !open && setPause(false)}>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Tea break</DialogTitle>
            <DialogDescription>The song is paused. If you leave now, its points won’t count.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3">
            <Button onClick={() => setPause(false)}>Keep playing</Button>
            <Button variant="secondary" onClick={onRestart}>Start the song again</Button>
            <Button variant="secondary" onClick={onLeave}>Leave song</Button>
            <Button variant="secondary" onClick={onHome}>Home screen</Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  )
}
