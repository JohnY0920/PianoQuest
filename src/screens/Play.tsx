import { cn } from 'cn'
import { PauseIcon } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Scenery } from '@/components/art/Scenery'
import { KeyPad } from '@/components/KeyPad'
import { Band, LevelBar, Particles } from '@/components/shared'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { worldById, type Buddy } from '@/data/worlds'
import { audio } from '@/game/audio'
import { buildChart, LANES, lanesIn, LEFT_HAND_KEYS, type Lane } from '@/game/chart'
import { emptyTally, Judge, type Hit, type Judgement, type Tally } from '@/game/judge'
import { SongPlayer } from '@/game/player'
import { levelFor } from '@/game/progress'
import type { Song } from '@/game/songs'
import { formatPoints } from '@/lib/utils'

/** Height of the rings above the bottom of the lanes, in pixels. */
const LINE_OFFSET = 46
const BEATS_PER_BAR = 4
const FEEDBACK: Record<Judgement, { text: string; japanese: string; className: string }> = {
  perfect: { text: 'Perfect!', japanese: 'かんぺき', className: 'text-[#ffd84d]' },
  ok: { text: 'OK', japanese: 'いいね', className: 'text-[#a9ecc0]' },
  wrong: { text: 'Wrong', japanese: 'あれれ', className: 'text-[#d3c8ee]' },
}

const laneCenter = (lane: number, keys: number) => `${((lane + 0.5) / keys) * 100}%`
const FIELD_WIDTH = { 4: 'max-w-md short:max-w-xl', 6: 'max-w-xl short:max-w-2xl', 8: 'max-w-[44rem] short:max-w-3xl' }

interface PlayProps {
  song: Song
  band: Buddy[]
  /** Points the player had before this song. */
  startPoints: number
  /** Shown before the first note, for new players and new keys. */
  hint: string | null
  onFinish: (tally: Tally) => void
  onRestart: () => void
  onLeave: () => void
}

export function Play({ song, band: initialBand, startPoints, hint, onFinish, onRestart, onLeave }: PlayProps) {
  const world = worldById(song.world)
  const { fallSeconds, keys } = world
  const lanes = lanesIn(world)
  const [band] = useState(initialBand)
  const chart = useMemo(() => buildChart(song), [song])
  const bars = useMemo(() => Array.from({ length: Math.ceil(song.lengthBeats / BEATS_PER_BAR) + 1 }, (_, bar) => bar), [song])

  const [tally, setTally] = useState<Tally>(emptyTally)
  const [pops, setPops] = useState<{ id: number; judgement: Judgement; lane: number }[]>([])
  const [started, setStarted] = useState(false)
  const [paused, setPaused] = useState(false)

  const game = useRef<{ player: SongPlayer; judge: Judge } | null>(null)
  const pausedRef = useRef(false)
  const popId = useRef(0)
  const field = useRef<HTMLDivElement>(null)
  const noteElements = useRef<(HTMLDivElement | null)[]>([])
  const barElements = useRef<(HTMLDivElement | null)[]>([])
  const beams = useRef<(HTMLDivElement | null)[]>([])
  const finish = useRef(onFinish)
  useEffect(() => {
    finish.current = onFinish
  }, [onFinish])

  /** Shows one judgement: the word floats up, and the note changes or disappears. */
  const show = useCallback(({ judgement, index }: Hit, judge: Judge, lane: number) => {
    setPops((current) => [...current.filter((pop) => pop.lane !== lane), { id: popId.current++, judgement, lane }])
    setTally(judge.tally)
    noteElements.current[index]!.dataset.state = judgement === 'wrong' ? 'missed' : judge.isHolding(index) ? 'holding' : 'hit'
  }, [])

  useEffect(() => {
    const player = new SongPlayer(song, chart, band.map((buddy) => buddy.id))
    const judge = new Judge(player.notes)
    game.current = { player, judge }
    const area = field.current!
    let frame = 0
    let height = area.clientHeight
    const resize = new ResizeObserver(() => {
      height = area.clientHeight
    })
    resize.observe(area)

    const tick = () => {
      frame = requestAnimationFrame(tick)
      if (pausedRef.current) return
      const now = player.now()
      for (const hit of judge.sweep(now)) show(hit, judge, player.notes[hit.index].lane)

      const line = height - LINE_OFFSET
      const heightAt = (time: number) => line * (1 - (time - now) / fallSeconds)
      player.notes.forEach((note, index) => {
        const element = noteElements.current[index]
        if (!element) return
        const head = judge.isHolding(index) ? line : heightAt(note.time)
        const tail = note.end === undefined ? head : Math.min(head, heightAt(note.end))
        const visible = head > -60 && tail < height + 60
        element.style.visibility = visible ? 'visible' : 'hidden'
        if (!visible) return
        element.style.transform = `translate3d(-50%, ${head.toFixed(1)}px, 0)`
        if (note.end !== undefined) element.style.setProperty('--tail', `${(head - tail).toFixed(1)}px`)
      })
      barElements.current.forEach((element, bar) => {
        if (!element) return
        const y = heightAt(player.leadIn + bar * BEATS_PER_BAR * player.secondsPerBeat)
        element.style.visibility = y > 0 && y < line ? 'visible' : 'hidden'
        element.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
      })

      const beat = (now - player.leadIn) / player.secondsPerBeat
      const phase = beat - Math.floor(beat)
      area.style.setProperty('--pulse', beat < -BEATS_PER_BAR ? '0' : ((1 - phase) ** 3).toFixed(3))
      setStarted(now > player.leadIn - 0.4)

      if (now >= player.endsAt) {
        cancelAnimationFrame(frame)
        finish.current(judge.tally)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      player.stop()
      game.current = null
    }
  }, [song, chart, band, fallSeconds, show])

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
            <span lang="ja" className="block text-sm text-primary sm:ml-2 sm:inline sm:text-base">{song.japanese}</span>
          </h1>
          <p className="text-right font-heading text-2xl leading-none tabular-nums sm:text-3xl short:order-last" data-testid="points">
            {formatPoints(tally.points)}<span className="ml-1 text-sm">points</span>
          </p>
          <LevelBar points={points} compact className="col-span-3 short:flex-1" />
        </div>
      </header>

      <Band buddies={band} beatSeconds={beatSeconds} paused={paused} className="relative z-10 -mb-1.5 h-[clamp(4.25rem,12vh,8rem)] w-full max-w-3xl shrink-0 pt-2 lg:hidden short:hidden" />

      <div className="flex min-h-0 w-full flex-1 items-end justify-center">
        <Band buddies={band.slice(0, 2)} beatSeconds={beatSeconds} paused={paused} className="hidden h-[min(11vw,24vh)] min-w-0 flex-1 pb-4 lg:flex short:hidden" />

        <div className={cn('relative flex h-full w-full flex-col px-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-0 short:pt-1.5', FIELD_WIDTH[keys])}>
          <div ref={field} className="relative min-h-0 flex-1 rounded-t-2xl border-[3px] border-b-0 border-ink bg-[#3a2140]/90 lg:rounded-t-none lg:border-t-0">
            <div className="absolute inset-0 overflow-hidden rounded-t-xl lg:rounded-none">
              {lanes.map(({ key, color }, lane) => (
                <div key={key} aria-hidden="true" className={cn('absolute inset-y-0', lane === LEFT_HAND_KEYS ? 'border-l-4 border-white/40' : 'border-white/15 not-first:border-l-2')} style={{ left: `${(lane / keys) * 100}%`, width: `${100 / keys}%` }}>
                  <div
                    ref={(element) => {
                      beams.current[lane] = element
                    }}
                    className="absolute inset-0 opacity-0 transition-opacity duration-150 data-lit:opacity-60 data-lit:duration-0"
                    style={{ background: `linear-gradient(to top, ${color}, transparent 75%)` }}
                  />
                </div>
              ))}
              {bars.map((bar) => (
                <div
                  key={bar}
                  aria-hidden="true"
                  ref={(element) => {
                    barElements.current[bar] = element
                  }}
                  className="invisible absolute inset-x-0 top-0 h-0.5 bg-white/30"
                />
              ))}
              {tally.combo >= 5 && (
                <div className="combo pointer-events-none absolute inset-x-0 top-[24%] text-center font-heading text-white/85">
                  <p className="text-6xl leading-none tabular-nums short:text-4xl" data-testid="combo">{tally.combo}</p>
                  <p className="text-lg">combo</p>
                </div>
              )}
              <div aria-hidden="true" className="rope absolute inset-x-0 h-3.5 opacity-80" style={{ bottom: LINE_OFFSET - 7 }} />
              {lanes.map(({ key, color }, lane) => (
                <div
                  key={key}
                  aria-hidden="true"
                  data-ring={lane}
                  className="ring-target absolute aspect-square max-w-[4.6rem] rounded-full border-[5px] sm:border-[6px] bg-[#3a2140] short:max-w-[3.6rem]"
                  style={{ left: laneCenter(lane, keys), width: `${78 / keys}%`, bottom: LINE_OFFSET, borderColor: color }}
                />
              ))}
              {chart.map((note, index) => (
                <div
                  key={index}
                  ref={(element) => {
                    noteElements.current[index] = element
                  }}
                  data-note={note.lane}
                  data-hold={note.hold > 0 || undefined}
                  className="group invisible absolute top-0 aspect-square max-w-16 data-[state=hit]:hidden data-[state=missed]:opacity-35 data-[state=missed]:grayscale short:max-w-[3.1rem]"
                  style={{ left: laneCenter(note.lane, keys), width: `${70 / keys}%` }}
                >
                  {note.hold > 0 && (
                    <div
                      className="absolute bottom-full left-1/2 w-[46%] -translate-x-1/2 rounded-t-full border-[3px] border-b-0 border-ink opacity-90 group-data-[state=holding]:brightness-125"
                      style={{ height: 'var(--tail)', bottom: '100%', backgroundColor: LANES[note.lane].color }}
                    />
                  )}
                  <NoteFace color={LANES[note.lane].color} singing={note.hold > 0} />
                </div>
              ))}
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
              <div key={id} aria-hidden="true" className="pointer-events-none absolute z-20" style={{ left: `clamp(2.5rem, ${laneCenter(lane, keys)}, 100% - 2.5rem)`, bottom: LINE_OFFSET + 14 }}>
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
              <div key={id} aria-hidden="true" className={cn('burst pointer-events-none absolute size-24 rounded-full border-[8px]', judgement === 'perfect' ? 'border-gold' : 'border-[#7fcf9b]')} style={{ left: laneCenter(lane, keys), bottom: LINE_OFFSET }} />
            ))}
          </div>
          <KeyPad keys={keys} onPress={press} onRelease={release} disabled={paused} className="h-[clamp(7rem,20vh,10.5rem)] shrink-0 short:h-[clamp(5rem,28dvh,7rem)]" />
        </div>

        <Band buddies={band.slice(2)} pia={false} beatSeconds={beatSeconds} paused={paused} className="hidden h-[min(11vw,24vh)] min-w-0 flex-1 pb-4 lg:flex short:hidden" />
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
          </div>
        </DialogContent>
      </Dialog>
    </main>
  )
}

function NoteFace({ color, singing }: { color: string; singing: boolean }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true" className="absolute inset-0 -translate-y-1/2">
      <circle cx="30" cy="30" r="27.500" fill="#fff" stroke="#4a2a3d" strokeWidth="4" />
      <circle cx="30" cy="30" r="20.500" fill={color} />
      <path d="M22 27v3M38 27v3" stroke="#4a2a3d" strokeWidth="5" strokeLinecap="round" />
      {singing
        ? <ellipse cx="30" cy="38" rx="4.500" ry="5" fill="#4a2a3d" />
        : <path d="M26 35q4 4.500 8 0" stroke="#4a2a3d" strokeWidth="3" strokeLinecap="round" fill="none" />}
    </svg>
  )
}
