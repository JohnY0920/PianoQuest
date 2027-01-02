import { cn } from 'cn'
import { HomeIcon, MapIcon, PlayIcon, RotateCcwIcon, StarIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BuddyArt } from '@/components/art/Characters'
import { Scenery } from '@/components/art/Scenery'
import { LevelBar, Particles } from '@/components/shared'
import { Button } from '@/components/ui/button'
import { audio } from '@/game/audio'
import { accuracyFor } from '@/game/judge'
import { levelFor, type SongOutcome } from '@/game/progress'
import type { Song } from '@/game/songs'
import { formatPoints } from '@/lib/utils'

const PRAISE: Record<number, { text: string; japanese: string }> = {
  3: { text: 'Wonderful!', japanese: 'すばらしい！' },
  2: { text: 'Well played!', japanese: 'じょうず！' },
  1: { text: 'You finished!', japanese: 'おつかれさま！' },
}

interface ResultsProps {
  song: Song
  outcome: SongOutcome
  nextSong?: Song
  onReplay: () => void
  onPlay: (song: Song) => void
  onMap: () => void
  onHome: () => void
  onUniverse?: () => void
}

export function Results({ song, outcome, nextSong, onReplay, onPlay, onMap, onHome, onUniverse }: ResultsProps) {
  const { tally, stars, newRecord, pointsBefore, pointsAfter, newBuddies, waitingBuddies, newWorlds } = outcome
  const [shownPoints, setShownPoints] = useState(pointsBefore)
  const leveledUp = levelFor(pointsAfter) > levelFor(pointsBefore)

  useEffect(() => {
    audio.fanfare(leveledUp)
    const timer = window.setTimeout(() => setShownPoints(pointsAfter), 900)
    return () => window.clearTimeout(timer)
  }, [leveledUp, pointsAfter])

  const counts = [
    ['Perfect', tally.perfect, 'bg-[#ffe9a3]'],
    ['OK', tally.ok, 'bg-[#cdf2d8]'],
    ['Wrong', tally.wrong, 'bg-[#e4dcf5]'],
  ] as const

  return (
    <main className="relative isolate grid min-h-dvh place-items-center p-3 py-6">
      <Scenery world={song.world} className="fixed inset-0 -z-10 size-full" />
      <div className="fixed inset-0 -z-10"><Particles world={song.world} /></div>

      <div className="sticker flex w-full max-w-xl flex-col gap-5 rounded-3xl bg-paper p-5 text-center sm:p-8">
        <div className="flex items-end justify-center gap-2" role="img" aria-label={`${stars} of 3 stars`}>
          {[1, 2, 3].map((star) => (
            <StarIcon
              key={star}
              strokeWidth={2}
              className={cn('stamp text-ink', star === 2 ? 'size-20 sm:size-24' : 'size-14 sm:size-16', star <= stars ? 'fill-gold' : 'fill-muted')}
              style={{ animationDelay: `${star * 0.16}s` }}
            />
          ))}
        </div>
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl">{PRAISE[stars].text}</h1>
          <p lang="ja" className="font-heading text-lg text-primary">{PRAISE[stars].japanese}</p>
          <p className="mt-1 text-muted-foreground">{song.title}, {song.credit}</p>
        </div>

        <dl className="grid grid-cols-3 gap-2.5">
          {counts.map(([label, count, tint]) => (
            <div key={label} className={cn('flex flex-col-reverse rounded-2xl border-[3px] border-ink py-2', tint)}>
              <dt>{label}</dt>
              <dd className="font-heading text-3xl tabular-nums">{count}</dd>
            </div>
          ))}
        </dl>
        {song.monster && !outcome.monsterLost && <p className="rounded-2xl border-[3px] border-ink bg-[#cdf2d8] px-4 py-2 font-heading">You defeated the monster!</p>}
        {outcome.monsterLost && <p className="rounded-2xl border-[3px] border-ink bg-gold px-4 py-2 font-heading">The monster won. You need 2 or 3 stars, so these points do not count.</p>}
        <p>
          <strong className="font-heading text-xl font-normal">+{formatPoints(outcome.monsterLost ? 0 : tally.points)} points</strong>
          <span className="block text-muted-foreground">{Math.round(accuracyFor(tally) * 100)}% accuracy, best combo {tally.maxCombo}{newRecord && '. That’s your best score on this song!'}</span>
        </p>

        <LevelBar points={shownPoints} className="text-left" />

        {newBuddies.map((buddy) => {
          const waiting = waitingBuddies.some((item) => item.id === buddy.id)
          return (
            <div key={buddy.id} className="stamp flex items-center gap-4 rounded-2xl border-[3px] border-ink bg-blossom p-3 text-left" style={{ animationDelay: '1.1s' }}>
              <BuddyArt id={buddy.id} className="size-24 shrink-0" />
              <p>
                <strong className="block font-heading text-xl font-normal">{waiting ? `${buddy.name} went to your inventory!` : `${buddy.name} joined your band!`}</strong>
                {waiting ? 'The band already has 5 buddies. Open Buddies to swap them in.' : `${buddy.instrument}. ${buddy.blurb}`}
              </p>
            </div>
          )
        })}
        {newWorlds.map((world) => (
          <div key={world.id} className="stamp relative isolate flex min-h-24 items-end overflow-hidden rounded-2xl border-[3px] border-ink p-3 text-left" style={{ animationDelay: '1.3s' }}>
            <Scenery world={world.id} className="absolute inset-0 -z-10 size-full" />
            <p className="rounded-xl border-[3px] border-ink bg-paper px-3 py-1 font-heading">New world: {world.name}</p>
          </div>
        ))}

        <div className="flex flex-wrap justify-center gap-3">
          {onUniverse && <Button onClick={onUniverse}>Next universe</Button>}
          {nextSong && <Button onClick={() => onPlay(nextSong)}><PlayIcon className="fill-current" /> Next: {nextSong.title}</Button>}
          <Button variant="secondary" onClick={onReplay}><RotateCcwIcon /> Play again</Button>
          <Button variant="secondary" onClick={onMap}><MapIcon /> Worlds</Button>
          <Button variant="secondary" onClick={onHome}><HomeIcon /> Home screen</Button>
        </div>
      </div>
    </main>
  )
}
