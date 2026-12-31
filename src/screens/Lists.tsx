import { HomeIcon, PlayIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { BuddyArt } from '@/components/art/Characters'
import { Stars } from '@/components/shared'
import { Button } from '@/components/ui/button'
import { BUDDIES, WORLDS, buddyHome, popBuddyNeed, worldById } from '@/data/worlds'
import type { Difficulty } from '@/game/chart'
import { bestKey, buddyMet, isSongUnlocked, isWorldUnlocked, songBefore, type Progress } from '@/game/progress'
import { ALL_SONGS, monsterOf, POP_SONGS, songsInWorld, type Song } from '@/game/songs'
import { hardParts } from '@/game/training'

function Frame({ title, onHome, children }: { title: string; onHome: () => void; children: ReactNode }) {
  return (
    <main className="min-h-dvh bg-paper p-3 pb-10 sm:p-5">
      <header className="mx-auto flex max-w-3xl flex-wrap items-center gap-3">
        <Button variant="secondary" onClick={onHome}><HomeIcon /> Home screen</Button>
        <h1 className="font-heading text-2xl sm:text-3xl">{title}</h1>
      </header>
      <div className="mx-auto mt-5 flex max-w-3xl flex-col gap-3">{children}</div>
    </main>
  )
}

export function PopList({ progress, picked, onPick, onPlay, onHome }: {
  progress: Progress
  picked: Song | null
  onPick: (song: Song | null) => void
  onPlay: (song: Song, difficulty: Difficulty) => void
  onHome: () => void
}) {
  return (
    <Frame title="Pop" onHome={onHome}>
      <p>Original songs in a Japanese pop style. Pick a song, then easy, medium or hard. Every song uses A, S, D and F.</p>
      {POP_SONGS.map((song) => (
        <div key={song.id} className="sticker rounded-2xl bg-white p-4">
          <button className="w-full text-left" onClick={() => onPick(picked?.id === song.id ? null : song)}>
            <span className="block font-heading text-lg">{song.title} <span lang="ja" className="text-primary">{song.japanese}</span></span>
            <span className="text-sm text-muted-foreground">{song.meaning}</span>
          </button>
          {picked?.id === song.id && (
            <div className="mt-3 flex flex-wrap gap-2">
              {(['easy', 'medium', 'hard'] as const).map((difficulty) => {
                const best = progress.best[bestKey(song, difficulty)]
                return (
                  <Button key={difficulty} variant="secondary" onClick={() => onPlay(song, difficulty)}>
                    <PlayIcon className="fill-current" /> {difficulty}
                    <Stars count={best?.stars ?? 0} label={best ? `${best.stars} stars` : 'Not played yet'} />
                  </Button>
                )
              })}
            </div>
          )}
        </div>
      ))}
    </Frame>
  )
}

export function TrainingList({ progress, onPlay, onHome }: { progress: Progress; onPlay: (song: Song) => void; onHome: () => void }) {
  const songs = ALL_SONGS.filter((song) => {
    if (song.world !== 'pop' && !isSongUnlocked(song, progress.best)) return false
    const stars = song.world === 'pop'
      ? Math.max(progress.best[bestKey(song, 'easy')]?.stars ?? 0, progress.best[bestKey(song, 'medium')]?.stars ?? 0, progress.best[bestKey(song, 'hard')]?.stars ?? 0)
      : progress.best[song.id]?.stars ?? 0
    return stars < 3
  })
  return (
    <Frame title="Training" onHome={onHome}>
      <p>Songs without 3 stars. Training plays the fast parts, and the parts you missed, until each part has no Wrong.</p>
      {songs.length === 0 && <p className="font-heading">Every song you can play already has 3 stars.</p>}
      {songs.map((song) => {
        const misses = progress.misses[song.id] ?? progress.misses[bestKey(song, 'medium')] ?? []
        const parts = hardParts(song, misses)
        return (
          <button key={song.id} onClick={() => onPlay(song)} className="sticker flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-left">
            <span>
              <span className="block font-heading text-lg">{song.title}</span>
              <span className="text-sm text-muted-foreground">{parts.length} hard {parts.length === 1 ? 'part' : 'parts'}</span>
            </span>
            <PlayIcon className="size-5" />
          </button>
        )
      })}
    </Frame>
  )
}

export function BuddyTracker({ progress, onHome }: { progress: Progress; onHome: () => void }) {
  return (
    <Frame title="Buddy tracker" onHome={onHome}>
      <p>Each world buddy joins when you get 2 or 3 stars on that world’s monster song. Secret pop buddies join as you get 2 or 3 stars on more pop songs on medium or hard.</p>
      {BUDDIES.map((buddy) => {
        const met = buddyMet(buddy, progress.best)
        const world = buddy.world === 'pop' ? undefined : worldById(buddy.world)
        const monster = world ? monsterOf(world.id)! : undefined
        const open = world ? isWorldUnlocked(world, progress.best) : true
        return (
          <div key={buddy.id} className="sticker flex items-center gap-4 rounded-2xl bg-white p-3">
            <BuddyArt id={buddy.id} className={`size-20 shrink-0 ${met ? '' : 'opacity-50 brightness-0'}`} />
            <div>
              <p className="font-heading text-lg">{met ? `${buddy.name} the ${buddy.kind}` : '???'}</p>
              <p className="text-sm">{buddyHome(buddy)}</p>
              <p className="text-sm text-muted-foreground">
                {met ? 'Mission finished.' : buddy.world === 'pop' ? `Mission: get 2 or 3 stars on ${popBuddyNeed(buddy)} pop ${popBuddyNeed(buddy) === 1 ? 'song' : 'songs'} on medium or hard.` : open ? `Mission: get 2 or 3 stars on ${monster!.title}.` : `Get 2 or 3 stars on ${songBefore(songsInWorld(world!.id)[0])?.title ?? 'the song before'}. Mission: get 2 or 3 stars on ${monster!.title}.`}
              </p>
            </div>
          </div>
        )
      })}
      <p className="text-sm text-muted-foreground">{WORLDS.length} worlds, {BUDDIES.length} buddies.</p>
    </Frame>
  )
}
