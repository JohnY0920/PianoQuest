import { cn } from 'cn'
import { HomeIcon, LockIcon, PlayIcon, UsersRoundIcon } from 'lucide-react'
import { Fragment, useEffect, useRef, useState } from 'react'
import { BuddyArt } from '@/components/art/Characters'
import { Scenery } from '@/components/art/Scenery'
import { LevelBar, MuteButton, Stars } from '@/components/shared'
import { Button } from '@/components/ui/button'
import { BUDDIES, WORLDS, type World, type WorldId } from '@/data/worlds'
import { LANES } from '@/game/chart'
import { buddyMet, isSongUnlocked, isWorldUnlocked, songBefore, type Progress } from '@/game/progress'
import { songsInWorld, type Song } from '@/game/songs'

interface WorldMapProps {
  progress: Progress
  world: WorldId
  saveFailed: boolean
  onWorld: (world: WorldId) => void
  onPlay: (song: Song) => void
  onBuddies: () => void
  onHome: () => void
  onMute: (muted: boolean) => void
}

export function WorldMap({ progress, world: selected, saveFailed, onWorld, onPlay, onBuddies, onHome, onMute }: WorldMapProps) {
  return (
    <main className="flex min-h-dvh flex-col gap-4 bg-paper p-3 pb-6 sm:p-5 lg:h-dvh lg:min-h-[38rem]">
      <header className="flex flex-wrap items-center gap-x-2 gap-y-3 sm:gap-x-5">
        <Button variant="secondary" onClick={onHome} className="max-sm:px-3"><HomeIcon /> Home screen</Button>
        <LevelBar points={progress.points} className="order-last w-full sm:order-none sm:w-auto sm:max-w-md sm:flex-1" />
        <div className="ml-auto flex gap-2">
          <Button variant="secondary" onClick={onBuddies} className="max-sm:px-3">
            <UsersRoundIcon /> <span className="max-sm:sr-only">Buddies</span>
          </Button>
          <MuteButton muted={progress.muted} onChange={onMute} />
        </div>
      </header>

      {saveFailed && (
        <p role="status" className="rounded-lg border-[3px] border-ink bg-gold px-4 py-2">
          This browser isn’t letting the game save, so your points will be lost when you close the page.
        </p>
      )}

      <h1 className="sr-only">Choose a world</h1>
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <Roller />
        <div className="flex min-h-0 flex-1 flex-col border-ink max-lg:border-x-[3px] lg:my-3 lg:flex-row lg:overflow-x-auto lg:border-y-[3px]">
          {WORLDS.map((world, index) => (
            <Fragment key={world.id}>
              {index % 10 === 0 && <PlanetBanner planet={index / 10 + 1} />}
              <WorldPanel world={world} progress={progress} open={world.id === selected} onOpen={() => onWorld(world.id)} onPlay={onPlay} />
            </Fragment>
          ))}
        </div>
        <Roller />
      </div>
    </main>
  )
}

/** A label at the start of each group of 10 worlds. */
function PlanetBanner({ planet }: { planet: number }) {
  return (
    <h2 className="flex shrink-0 items-center justify-center border-ink bg-gold px-3 py-2 font-heading text-xl max-lg:border-b-[3px] lg:w-14 lg:border-r-[3px] lg:px-0 lg:text-lg lg:[writing-mode:vertical-rl]">
      Planet {planet}
    </h2>
  )
}

/** One of the wooden rods the picture scroll is wound on. */
function Roller() {
  return (
    <div aria-hidden="true" className="relative z-10 h-5 shrink-0 rounded-full border-[3px] border-ink bg-linear-to-b from-[#e0a873] to-[#a8683f] lg:h-auto lg:w-6 lg:bg-linear-to-r">
      <div className="absolute inset-x-[18%] inset-y-0 border-x-[3px] border-ink bg-primary lg:inset-x-0 lg:inset-y-[12%] lg:border-x-0 lg:border-y-[3px]" />
    </div>
  )
}

function WorldPanel({ world, progress, open, onOpen, onPlay }: { world: World; progress: Progress; open: boolean; onOpen: () => void; onPlay: (song: Song) => void }) {
  const [nudged, setNudged] = useState(false)
  const panel = useRef<HTMLElement>(null)
  const unlocked = isWorldUnlocked(world, progress.best)
  const firstOfPlanet = WORLDS.findIndex((candidate) => candidate.id === world.id) % 10 === 0
  useEffect(() => {
    if (open && unlocked) {
      const banner = firstOfPlanet ? panel.current?.previousElementSibling : null
      const scroller = panel.current?.parentElement
      if (banner instanceof HTMLElement && scroller && scroller.scrollWidth > scroller.clientWidth) {
        const left = scroller.scrollLeft + banner.getBoundingClientRect().left - scroller.getBoundingClientRect().left
        scroller.scrollTo({ left, behavior: 'smooth' })
      } else {
        if (banner instanceof HTMLElement) {
          const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0
          window.scrollTo({ top: window.scrollY + banner.getBoundingClientRect().top - headerHeight - 16, behavior: 'smooth' })
        } else {
          panel.current?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
        }
      }
    }
  }, [open, unlocked, firstOfPlanet])
  const gate = songBefore(songsInWorld(world.id)[0])
  const buddy = BUDDIES.find((candidate) => candidate.world === world.id)!
  const buddyJoined = buddyMet(buddy, progress.best)
  const showSongs = open && unlocked

  return (
    <section
      ref={panel}
      aria-label={world.name}
      className={cn(
        'relative isolate flex min-h-24 flex-col overflow-hidden border-ink transition-[flex-grow] duration-300 not-last:border-b-[3px] motion-reduce:transition-none lg:min-h-0 lg:shrink-0 lg:not-last:border-r-[3px] lg:not-last:border-b-0',
        open ? 'max-lg:min-h-[26rem] lg:min-w-[22rem] lg:grow' : 'lg:min-w-[5.5rem] lg:grow',
      )}
    >
      <Scenery world={world.id} className={cn('absolute inset-0 -z-10 size-full', !unlocked && 'opacity-45 saturate-[0.35]')} />
      <button
        aria-expanded={unlocked ? open : undefined}
        aria-disabled={!unlocked}
        onClick={unlocked ? onOpen : () => setNudged(true)}
        className={cn(
          'flex w-full items-center gap-3 p-3 text-left outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-inset',
          open ? 'lg:p-5' : 'flex-1 lg:flex-col lg:items-stretch lg:text-center',
        )}
      >
        <span className="rounded-xl border-[3px] border-ink bg-paper px-3.5 py-2">
          <span className={cn('block font-heading leading-tight', open ? 'text-xl lg:text-2xl' : 'text-lg')}>{world.name}</span>
          {world.japanese && <span lang="ja" className="block text-sm font-extrabold text-muted-foreground">{world.japanese}</span>}
        </span>
        {!unlocked && (
          <span key={String(nudged)} onAnimationEnd={() => setNudged(false)} className={cn('ml-auto inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border-[3px] border-ink bg-white px-3 py-1 font-heading lg:mx-auto lg:my-auto', nudged && 'stamp')}>
            <LockIcon className="size-4" /> 2 stars on {gate?.title}
          </span>
        )}
      </button>

      {showSongs && (
        <div className="mt-auto flex flex-col gap-3 p-3 lg:p-5">
          <div className="flex items-end gap-2">
            <BuddyArt id={buddy.id} gear={progress.gear[buddy.id]} className={cn('w-24 shrink-0 lg:w-36', !buddyJoined && 'opacity-60 brightness-0')} />
            <p className="mb-3 rounded-2xl rounded-bl-none border-[3px] border-ink bg-white px-3.5 py-2">
              {buddyJoined
                ? (progress.resting.includes(buddy.id) ? `${buddy.name} the ${buddy.kind} is waiting in your inventory.` : `${buddy.name} the ${buddy.kind} is in your band!`)
                : 'Get 2 or 3 stars on the monster song, and a buddy will join you.'}
            </p>
          </div>
          <p className="flex w-fit items-center gap-1 rounded-full border-[3px] border-ink bg-paper py-1 pr-1.5 pl-3 text-sm font-extrabold">
            <span className="mr-1">Keys</span>
            {LANES.map(({ key, color }) => (
              <span key={key} className="grid size-6 place-items-center rounded-full border-2 border-ink font-heading" style={{ backgroundColor: color }}>{key}</span>
            ))}
          </p>
          {songsInWorld(world.id).map((song) => {
            const best = progress.best[song.id]
            const openSong = isSongUnlocked(song, progress.best)
            const need = songBefore(song)
            return (
              <button
                key={song.id}
                disabled={!openSong}
                onClick={() => onPlay(song)}
                className="sticker flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 text-left outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-ring active:translate-y-0.5 disabled:opacity-70"
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-lg leading-tight">
                    {song.title} {song.japanese && <span lang="ja" className="inline-block text-base text-primary">{song.japanese}</span>}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{openSong ? (song.monster ? `Monster song. ${song.meaning}` : song.meaning) : `Get 2 or 3 stars on ${need?.title} to open this song.`}</span>
                  <span className="mt-1.5 block"><Stars count={best?.stars ?? 0} label={best ? `Best: ${best.stars} of 3 stars` : 'Not played yet'} /></span>
                </span>
                <span className="grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-primary text-white">{openSong ? <PlayIcon className="ml-0.5 size-5 fill-current" /> : <LockIcon className="size-5" />}</span>
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}
