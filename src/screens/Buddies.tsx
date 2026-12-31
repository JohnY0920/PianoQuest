import { cn } from 'cn'
import { ArrowLeftIcon, LockIcon, MusicIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { BuddyArt } from '@/components/art/Characters'
import { LevelBar } from '@/components/shared'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { buddyExtras, instrumentName, shopById, type ShopId } from '@/data/shop'
import { BUDDIES, buddyColor, buddyHome, popBuddyNeed, type Buddy, type BuddyId } from '@/data/worlds'
import { audio } from '@/game/audio'
import { BAND_LIMIT, bandFor, buddyMet, type Progress } from '@/game/progress'

interface BuddiesProps {
  progress: Progress
  /** Name of the screen the back button returns to. */
  backTo: string
  onToggle: (id: BuddyId, inBand: boolean) => void
  onEquip: (id: BuddyId, gear: ShopId | null) => void
  onBack: () => void
}

export function Buddies({ progress, backTo, onToggle, onEquip, onBack }: BuddiesProps) {
  const met = BUDDIES.filter((buddy) => buddyMet(buddy, progress.best))
  const band = bandFor(progress)
  const inventory = met.filter((buddy) => progress.resting.includes(buddy.id))
  const unknown = BUDDIES.filter((buddy) => !buddyMet(buddy, progress.best))
  const bandFull = band.length >= BAND_LIMIT
  return (
    <main className="min-h-dvh bg-blossom p-3 pb-10 sm:p-5">
      <header className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-3">
        <Button variant="secondary" onClick={onBack}><ArrowLeftIcon /> {backTo}</Button>
        <h1 className="font-heading text-2xl sm:text-3xl">Instrument buddies</h1>
        <LevelBar points={progress.points} className="w-full sm:ml-auto sm:w-80" />
      </header>

      <Group title="In the band" count={band.length}>
        {met.length > 0 ? (
          <>
            <p>Only {BAND_LIMIT} buddies can play in the band. They dance and play along in every song. Pia stays the host and does not count.</p>
            {bandFull && <p className="mt-1">The band is full. Turn someone off, then turn on a buddy from the inventory.</p>}
            {band.length > 0 ? (
              <Cards>
                {band.map((buddy) => (
                  <BuddyCard key={buddy.id} buddy={buddy} progress={progress} inBand bandFull={false} onToggle={onToggle} onEquip={onEquip} />
                ))}
              </Cards>
            ) : (
              <p className="mt-2">Nobody is in the band right now. Turn on a buddy from the inventory.</p>
            )}
          </>
        ) : (
          <p>You haven’t met anyone yet. Get 2 or 3 stars on a world’s monster song, and that world’s buddy will join you.</p>
        )}
      </Group>

      {inventory.length > 0 && (
        <Group title="Inventory" count={inventory.length}>
          <p>These buddies are waiting. Turn one on when there is room in the band.</p>
          <Cards>
            {inventory.map((buddy) => (
              <BuddyCard key={buddy.id} buddy={buddy} progress={progress} inBand={false} bandFull={bandFull} onToggle={onToggle} onEquip={onEquip} />
            ))}
          </Cards>
        </Group>
      )}

      {unknown.length > 0 && (
        <Group title="Unknown buddies" count={unknown.length}>
          <Cards>
            {unknown.map((buddy) => (
              <li key={buddy.id} className="sticker flex flex-col rounded-3xl bg-paper/60 p-4">
                <Portrait buddy={buddy} artClassName="opacity-50 brightness-0" />
                <h3 className="mt-3 font-heading text-xl"><span aria-hidden="true">???</span><span className="sr-only">Unknown buddy</span></h3>
                <p>{buddy.world === 'pop' ? 'A secret buddy is waiting to meet you.' : `Someone from ${buddyHome(buddy)} is waiting to meet you.`}</p>
                <p className="mt-2 flex items-center gap-1.5 font-heading"><LockIcon className="size-4" /> {buddy.world === 'pop' ? `Get 2 or 3 stars on ${popBuddyNeed(buddy)} pop ${popBuddyNeed(buddy) === 1 ? 'song' : 'songs'} on medium or hard` : 'Joins after the monster song'}</p>
              </li>
            ))}
          </Cards>
        </Group>
      )}
    </main>
  )
}

function Group({ title, count, children }: { title: string; count: number; children: ReactNode }) {
  return (
    <section className="mx-auto mt-7 max-w-5xl">
      <h2 className="mb-1 font-heading text-xl sm:text-2xl">{title} <span className="text-primary">{count}</span></h2>
      {children}
    </section>
  )
}

function Cards({ children }: { children: ReactNode }) {
  return <ul className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</ul>
}

function Portrait({ buddy, gear, className, artClassName }: { buddy: Buddy; gear?: ShopId; className?: string; artClassName?: string }) {
  return (
    <div className={cn('grid place-items-center rounded-2xl py-3', className)} style={{ backgroundColor: `${buddyColor(buddy)}55` }}>
      <BuddyArt id={buddy.id} gear={gear} className={cn('size-40', artClassName)} />
    </div>
  )
}

function BuddyCard({ buddy, progress, inBand, bandFull, onToggle, onEquip }: {
  buddy: Buddy
  progress: Progress
  inBand: boolean
  bandFull: boolean
  onToggle: BuddiesProps['onToggle']
  onEquip: BuddiesProps['onEquip']
}) {
  const switchId = `band-${buddy.id}`
  const blocked = !inBand && bandFull
  const gear = progress.gear[buddy.id]
  return (
    <li className="sticker flex flex-col rounded-3xl bg-paper p-4">
      <Portrait buddy={buddy} gear={gear} className="band" artClassName={cn(!inBand && '[animation:none]')} />
      <h3 className="mt-3 font-heading text-xl">{buddy.name} the {buddy.kind}</h3>
      <p className="text-muted-foreground">{instrumentName(buddy, gear)}. {buddy.blurb}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant={gear ? 'secondary' : 'default'} onClick={() => onEquip(buddy.id, null)}>{buddy.instrument}</Button>
        {buddyExtras(buddy).map((id) => {
          const owned = progress.owned.includes(id)
          return (
            <Button key={id} variant={gear === id ? 'default' : 'secondary'} disabled={!owned} onClick={() => onEquip(buddy.id, id)}>
              {owned ? shopById(id).name : `${shopById(id).name} · shop`}
            </Button>
          )
        })}
      </div>
      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <label htmlFor={switchId} className={cn('flex items-center gap-2.5', blocked ? 'cursor-not-allowed opacity-70' : 'cursor-pointer')}>
          <Switch id={switchId} checked={inBand} disabled={blocked} onCheckedChange={(checked) => onToggle(buddy.id, checked)} />
          {inBand ? 'In the band' : blocked ? 'Band is full' : 'Waiting'}
        </label>
        <Button variant="secondary" onClick={() => audio.solo(buddy.id, gear ?? buddy.part)} aria-label={`Hear ${buddy.name} play`}><MusicIcon /> Hear</Button>
      </div>
    </li>
  )
}
