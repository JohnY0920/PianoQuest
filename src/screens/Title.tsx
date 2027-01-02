import { DumbbellIcon, ListMusicIcon, MessageCircleIcon, MessagesSquareIcon, PlayIcon, ShoppingBagIcon, UsersRoundIcon } from 'lucide-react'
import { Scenery } from '@/components/art/Scenery'
import { KeyPad } from '@/components/KeyPad'
import { Band, MuteButton, Particles } from '@/components/shared'
import { Button } from '@/components/ui/button'
import { audio } from '@/game/audio'
import type { Lane } from '@/game/chart'
import { bandFor, type Progress } from '@/game/progress'

const TITLE_NOTES = [64, 69, 71, 76]
const play = (lane: Lane) => audio.piano(TITLE_NOTES[lane])

interface TitleProps {
  progress: Progress
  onStart: () => void
  onBuddies: () => void
  onPop: () => void
  onTraining: () => void
  onTracker: () => void
  onPianoBuddy: () => void
  onChat: () => void
  onShop: () => void
  onMute: (muted: boolean) => void
}

export function Title({ progress, onStart, onBuddies, onPop, onTraining, onTracker, onPianoBuddy, onChat, onShop, onMute }: TitleProps) {
  return (
    <main className="relative flex h-dvh min-h-[34rem] flex-col short:min-h-[19rem] items-center overflow-y-auto">
      <Scenery world="forest" className="absolute inset-0 size-full" />
      <Particles world="forest" />
      <div className="absolute top-4 right-4 z-10">
        <MuteButton muted={progress.muted} onChange={onMute} />
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-center gap-2 px-4 pt-3 text-center sm:gap-3 sm:pt-8 short:gap-2 short:pt-2">
        <div>
          <h1 className="logo text-[clamp(2.6rem,13vw,8rem)] short:text-[17dvh]">
            <span className="inline-block -rotate-3">Piano</span>{' '}
            <span className="inline-block rotate-2 text-gold">Quest</span>
          </h1>
          <p lang="ja" className="sticker relative mt-3 inline-block -rotate-1 rounded-lg bg-primary px-5 py-1 font-heading text-xl text-white sm:text-2xl short:hidden">
            ピアノクエスト
          </p>
        </div>
        <p className="font-heading text-xl short:text-base">Hi, {progress.name}!</p>
        <p className="rounded-full border-[3px] border-ink bg-paper px-3 py-0.5 font-heading text-base short:text-sm">Made by Jasper Yin</p>
        <div className="flex max-w-xl flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="max-sm:h-12 max-sm:px-5 max-sm:text-lg short:h-10 short:px-4 short:text-base" onClick={onStart}>
            <PlayIcon className="fill-current" />
            {progress.points > 0 ? 'Keep playing' : 'Start the festival'}
          </Button>
          <Button size="lg" variant="secondary" className="max-sm:h-11 max-sm:px-4 max-sm:text-base short:h-10 short:px-3 short:text-sm" onClick={onPop}><ListMusicIcon /> Pop</Button>
          <Button size="lg" variant="secondary" className="max-sm:h-11 max-sm:px-4 max-sm:text-base short:h-10 short:px-3 short:text-sm" onClick={onTraining}><DumbbellIcon /> Training</Button>
          <Button size="lg" variant="secondary" className="max-sm:h-11 max-sm:px-4 max-sm:text-base short:h-10 short:px-3 short:text-sm" onClick={onTracker}>Buddy tracker</Button>
          <Button size="lg" variant="secondary" className="max-sm:h-11 max-sm:px-4 max-sm:text-base short:h-10 short:px-3 short:text-sm" onClick={onBuddies}><UsersRoundIcon /> Buddies</Button>
          <Button size="lg" variant="secondary" className="max-sm:h-11 max-sm:px-4 max-sm:text-base short:h-10 short:px-3 short:text-sm" onClick={onPianoBuddy}><MessageCircleIcon /> Piano buddy</Button>
          <Button size="lg" variant="secondary" className="max-sm:h-11 max-sm:px-4 max-sm:text-base short:h-10 short:px-3 short:text-sm" onClick={onChat}><MessagesSquareIcon /> Game chat</Button>
          <Button size="lg" variant="secondary" className="max-sm:h-11 max-sm:px-4 max-sm:text-base short:h-10 short:px-3 short:text-sm" onClick={onShop}><ShoppingBagIcon /> Shop</Button>
        </div>
      </div>

      <div className="relative mt-auto w-full max-w-3xl px-3">
        <Band buddies={bandFor(progress)} gear={progress.gear} className="-mb-2 h-[clamp(5.5rem,19vh,10rem)] short:hidden" />
        <div className="h-3 rounded-t-xl border-[3px] border-b-0 border-ink bg-primary" />
        <KeyPad onPress={play} className="h-[clamp(6rem,20vh,11rem)] short:h-[26dvh] pb-3" />
      </div>
    </main>
  )
}
