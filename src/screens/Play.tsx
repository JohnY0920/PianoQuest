import { cn } from 'cn'
import { PauseIcon } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Scenery } from '@/components/art/Scenery'
import { Piano } from '@/components/Piano'
import { Band, LevelBar, Particles } from '@/components/shared'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { worldById, type Buddy } from '@/data/worlds'
import { audio } from '@/game/audio'
import { emptyTally, Judge, type Judgement, type Tally } from '@/game/judge'
import { isBlack, layoutKeys } from '@/game/keyboard'
import { SongPlayer } from '@/game/player'
import { levelFor } from '@/game/progress'
import type { Song } from '@/game/songs'
import { formatPoints } from '@/lib/utils'

const LINE_OFFSET = 34
const HINT_SECONDS = 0.7
const FEEDBACK: Record<Judgement, { text: string; japanese: string; className: string }> = {
  perfect: { text: 'Perfect!', japanese: 'かんぺき', className: 'text-[#ffd84d]' },
  ok: { text: 'OK', japanese: 'いいね', className: 'text-[#a9ecc0]' },
  wrong: { text: 'Wrong', japanese: 'あれれ', className: 'text-[#d3c8ee]' },
}

interface PlayProps {
  song: Song
  band: Buddy[]
  /** Points the player had before this song. */
  startPoints: number
  firstTime: boolean
  onFinish: (tally: Tally) => void
  onRestart: () => void
  onLeave: () => void
}

export function Play({ song, band: initialBand, startPoints, firstTime, onFinish, onRestart, onLeave }: PlayProps) {
  const world = worldById(song.world)
  const [band] = useState(initialBand)
  const layout = useMemo(() => layoutKeys(song.notes.map((note) => note.midi)), [song])
  const centers = useMemo(() => new Map(layout.all.map((key) => [key.midi, key.center])), [layout])

  const [tally, setTally] = useState<Tally>(emptyTally)
  const [pops, setPops] = useState<{ id: number; judgement: Judgement; center: number }[]>([])
  const [nextMidi, setNextMidi] = useState<number>()
  const [started, setStarted] = useState(false)
  const [paused, setPaused] = useState(false)

  const game = useRef<{ player: SongPlayer; judge: Judge } | null>(null)
  const pausedRef = useRef(false)
  const popId = useRef(0)
  const lane = useRef<HTMLDivElement>(null)
  const noteElements = useRef<(HTMLDivElement | null)[]>([])
  const finish = useRef(onFinish)
  useEffect(() => {
    finish.current = onFinish
  }, [onFinish])

  const pop = useCallback((judgement: Judgement, midi: number) => {
    setPops((current) => [...current, { id: popId.current++, judgement, center: centers.get(midi) ?? 50 }])
  }, [centers])

  useEffect(() => {
    const player = new SongPlayer(song, band.map((buddy) => buddy.id))
    const judge = new Judge(player.notes)
    game.current = { player, judge }
    let frame = 0
    let height = lane.current!.clientHeight
    const resize = new ResizeObserver(() => {
      height = lane.current?.clientHeight ?? height
    })
    resize.observe(lane.current!)

    const tick = () => {
      frame = requestAnimationFrame(tick)
      if (pausedRef.current) return
      const now = player.now()
      const missed = judge.sweep(now)
      for (const index of missed) {
        pop('wrong', player.notes[index].midi)
        noteElements.current[index]!.dataset.result = 'wrong'
      }
      if (missed.length) setTally(judge.tally)

      const line = height - LINE_OFFSET
      let next: number | undefined
      player.notes.forEach((note, index) => {
        const element = noteElements.current[index]
        if (!element) return
        const until = note.time - now
        const y = line * (1 - until / world.fallSeconds)
        const visible = y > -60 && y < height + 60
        element.style.visibility = visible ? 'visible' : 'hidden'
        if (visible) element.style.transform = `translate3d(-50%, ${y.toFixed(1)}px, 0) translateY(-50%)`
        if (next === undefined && !judge.results[index] && until < HINT_SECONDS) next = note.midi
      })
      setNextMidi(next)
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
  }, [song, band, world.fallSeconds, pop])

  const setPause = useCallback((value: boolean) => {
    pausedRef.current = value
    setPaused(value)
    if (value) game.current?.player.pause()
    else game.current?.player.resume()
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

  const press = useCallback((midi: number) => {
    if (!game.current || pausedRef.current) return
    const { player, judge } = game.current
    const hit = judge.press(midi, player.now())
    audio.piano(midi, hit?.judgement === 'wrong' ? 0.6 : 1)
    if (!hit) return
    if (hit.judgement !== 'wrong') audio.tap(hit.judgement === 'perfect')
    noteElements.current[hit.index]!.dataset.result = hit.judgement
    pop(hit.judgement, midi)
    setTally(judge.tally)
  }, [pop])

  const points = startPoints + tally.points
  const levelsGained = levelFor(points) - levelFor(startPoints)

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
          <LevelBar points={points} compact className="col-span-2 short:flex-1" />
          <p className="min-w-24 text-right font-heading text-sm tabular-nums short:hidden">{tally.combo} in a row</p>
        </div>
      </header>

      <Band buddies={band} beatSeconds={60 / song.bpm} paused={paused} className="relative z-10 -mb-1.5 h-[clamp(4.25rem,14vh,8rem)] w-full max-w-3xl shrink-0 pt-2 short:hidden" />

      <div className="relative flex min-h-0 w-full max-w-3xl flex-1 flex-col px-1.5 short:pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-4">
        <div ref={lane} className="relative min-h-0 flex-1 rounded-t-2xl border-[3px] border-b-0 border-ink bg-paper/90">
          <div className="absolute inset-0 overflow-hidden rounded-t-xl">
            {layout.whites.map((key, index) => (
              <div key={key.midi} aria-hidden="true" className={cn('absolute inset-y-0', index % 2 && 'bg-blossom/45')} style={{ left: `${(index / layout.whites.length) * 100}%`, width: `${100 / layout.whites.length}%` }} />
            ))}
            <div aria-hidden="true" className="rope absolute inset-x-0 h-4" style={{ bottom: LINE_OFFSET - 8 }} />
            {song.notes.map((note, index) => (
              <div
                key={index}
                ref={(element) => {
                  noteElements.current[index] = element
                }}
                data-note={note.midi}
                className="invisible absolute top-0 w-[calc(100%/var(--keys)*0.96)] max-w-14 data-[result=ok]:hidden data-[result=perfect]:hidden data-[result=wrong]:opacity-40 data-[result=wrong]:grayscale"
                style={{ left: `${centers.get(note.midi)}%`, '--keys': layout.whites.length } as CSSProperties}
              >
                <NoteFace color={isBlack(note.midi) ? world.noteAlt : world.note} />
              </div>
            ))}
          </div>

          {!started && (
            <p className="sticker absolute top-1/3 left-1/2 w-max max-w-[90%] -translate-x-1/2 rounded-2xl bg-white px-6 py-3 text-center font-heading text-xl">
              {firstTime ? 'Press a key when its note reaches the rope' : 'Ready…'}
            </p>
          )}
          {levelsGained > 0 && (
            <p key={levelsGained} role="status" className="stamp sticker absolute -top-20 short:top-2 left-1/2 z-30 -ml-24 w-48 rounded-2xl bg-gold py-2 text-center font-heading text-2xl [animation:stamp_0.5s_both,fade-out_0.4s_2.2s_forwards]">
              Level up!
            </p>
          )}
          {pops.map(({ id, judgement, center }) => (
            <div key={id} aria-hidden="true" className="pointer-events-none absolute z-20" style={{ left: `clamp(3.6rem, ${center}%, calc(100% - 3.6rem))`, bottom: LINE_OFFSET }}>
              <div
                data-feedback={judgement}
                className={cn('feedback logo absolute bottom-2 text-center text-[1.7rem] whitespace-nowrap sm:text-4xl', FEEDBACK[judgement].className)}
                onAnimationEnd={() => setPops((current) => current.filter((entry) => entry.id !== id))}
              >
                {FEEDBACK[judgement].text}
                <span lang="ja" className="block text-[0.5em]">{FEEDBACK[judgement].japanese}</span>
              </div>
            </div>
          ))}
          {pops.filter((entry) => entry.judgement !== 'wrong').map(({ id, judgement, center }) => (
            <div key={id} aria-hidden="true" className={cn('burst pointer-events-none absolute size-20 rounded-full border-[7px]', judgement === 'perfect' ? 'border-gold' : 'border-[#7fcf9b]')} style={{ left: `${center}%`, bottom: LINE_OFFSET }} />
          ))}
        </div>
        <Piano layout={layout} onPress={press} nextMidi={nextMidi} disabled={paused} className="h-[clamp(7.5rem,25vh,13rem)] shrink-0 short:h-[clamp(6rem,34dvh,8rem)]" />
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

function NoteFace({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true" className="block w-full">
      <circle cx="30" cy="30" r="27.500" fill="#fff" stroke="#4a2a3d" strokeWidth="4" />
      <circle cx="30" cy="30" r="20.500" fill={color} />
      <path d="M22 27v3M38 27v3" stroke="#4a2a3d" strokeWidth="5" strokeLinecap="round" />
      <path d="M26 35q4 4.500 8 0" stroke="#4a2a3d" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  )
}
