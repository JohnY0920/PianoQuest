import { HomeIcon, MusicIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SHOP, type ShopId } from '@/data/shop'
import { audio } from '@/game/audio'
import type { Progress } from '@/game/progress'
import { formatPoints } from '@/lib/utils'

export function Shop({ progress, onBuy, onHome }: {
  progress: Progress
  onBuy: (id: ShopId) => void
  onHome: () => void
}) {
  return (
    <main className="min-h-dvh bg-blossom p-3 pb-10 sm:p-5">
      <header className="mx-auto flex max-w-5xl flex-wrap items-center gap-3">
        <Button variant="secondary" onClick={onHome}><HomeIcon /> Home screen</Button>
        <h1 className="font-heading text-2xl sm:text-3xl">Instrument shop</h1>
        <p className="ml-auto font-heading">{formatPoints(progress.points)} points</p>
      </header>
      <p className="mx-auto mt-4 max-w-5xl">Buy a new instrument once. Then open Buddies and give it to a buddy who can learn it. Starting instruments stay free.</p>
      <ul className="mx-auto mt-5 grid max-w-5xl gap-4 sm:grid-cols-2">
        {SHOP.map((item) => {
          const owned = progress.owned.includes(item.id)
          const canBuy = !owned && progress.points >= item.price
          return (
            <li key={item.id} className="sticker flex flex-col rounded-3xl bg-paper p-4">
              <h2 className="font-heading text-xl">{item.name}</h2>
              <p className="text-muted-foreground">{item.blurb}</p>
              <p className="mt-2 font-heading">{formatPoints(item.price)} points</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                <Button variant="secondary" onClick={() => audio.hearShop(item.id)} aria-label={`Hear the ${item.name}`}><MusicIcon /> Hear</Button>
                {owned ? (
                  <p className="self-center font-heading">Owned</p>
                ) : (
                  <Button disabled={!canBuy} onClick={() => onBuy(item.id)}>{canBuy ? 'Buy' : 'Need more points'}</Button>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
