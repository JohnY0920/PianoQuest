import { cn } from 'cn'
import { ArrowLeftIcon, LockIcon, MusicIcon } from 'lucide-react'
import { BuddyArt } from '@/components/art/Characters'
import { LevelBar } from '@/components/shared'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { BUDDIES, worldById, type BuddyId } from '@/data/worlds'
import { audio } from '@/game/audio'
import { levelFor, type Progress } from '@/game/progress'

interface BuddiesProps {
  progress: Progress
  onToggle: (id: BuddyId, inBand: boolean) => void
  onBack: () => void
}

export function Buddies({ progress, onToggle, onBack }: BuddiesProps) {
  const level = levelFor(progress.points)
  return (
    <main className="min-h-dvh bg-blossom p-3 pb-10 sm:p-5">
      <header className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-3">
        <Button variant="secondary" onClick={onBack}><ArrowLeftIcon /> Worlds</Button>
        <h1 className="font-heading text-2xl sm:text-3xl">Instrument buddies</h1>
        <LevelBar points={progress.points} className="w-full sm:ml-auto sm:w-80" />
      </header>
      <p className="mx-auto mt-5 max-w-5xl">Buddies in your band dance and play along in every song.</p>

      <ul className="mx-auto mt-4 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BUDDIES.map((buddy) => {
          const unlocked = level >= buddy.unlockLevel
          const inBand = !progress.resting.includes(buddy.id)
          const switchId = `band-${buddy.id}`
          return (
            <li key={buddy.id} className={cn('sticker flex flex-col rounded-3xl p-4', unlocked ? 'bg-paper' : 'bg-paper/60')}>
              <div className={cn('grid place-items-center rounded-2xl py-3', unlocked && 'band')} style={{ backgroundColor: `${worldById(buddy.world).color}55` }}>
                <BuddyArt id={buddy.id} className={cn('size-40', !unlocked && 'opacity-50 brightness-0', unlocked && !inBand && '[animation:none]')} />
              </div>
              {unlocked ? (
                <>
                  <h2 className="mt-3 font-heading text-xl">{buddy.name} the {buddy.kind}</h2>
                  <p className="text-muted-foreground">{buddy.instrument}. {buddy.blurb}</p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    <label htmlFor={switchId} className="flex cursor-pointer items-center gap-2.5">
                      <Switch id={switchId} checked={inBand} onCheckedChange={(checked) => onToggle(buddy.id, checked)} />
                      In the band
                    </label>
                    <Button variant="secondary" onClick={() => audio.solo(buddy.id)} aria-label={`Hear ${buddy.name} play`}><MusicIcon /> Hear</Button>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="mt-3 flex items-center gap-2 font-heading text-xl"><LockIcon className="size-5" /> Level {buddy.unlockLevel}</h2>
                  <p>Someone from {worldById(buddy.world).name} is waiting to meet you.</p>
                </>
              )}
            </li>
          )
        })}
      </ul>
    </main>
  )
}
