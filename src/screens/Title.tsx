import { PlayIcon, UsersRoundIcon } from 'lucide-react'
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
  onMute: (muted: boolean) => void
}

export function Title({ progress, onStart, onBuddies, onMute }: TitleProps) {
  return (
    <main className="relative flex h-dvh min-h-[34rem] flex-col short:min-h-[19rem] items-center overflow-hidden">
      <Scenery world="forest" className="absolute inset-0 size-full" />
      <Particles world="forest" />
      <div className="absolute top-4 right-4 z-10">
        <MuteButton muted={progress.muted} onChange={onMute} />
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-center gap-5 px-4 pt-5 text-center sm:pt-10 short:gap-3 short:pt-3">
        <div>
          <h1 className="logo text-[clamp(3.4rem,13vw,8rem)] short:text-[17dvh]">
            <span className="inline-block -rotate-3">Piano</span>{' '}
            <span className="inline-block rotate-2 text-gold">Quest</span>
          </h1>
          <p lang="ja" className="sticker relative mt-3 inline-block -rotate-1 rounded-lg bg-primary px-5 py-1 font-heading text-xl text-white sm:text-2xl short:hidden">
            ピアノクエスト
          </p>
        </div>
        <div className="flex flex-col items-center gap-3 short:flex-row">
          <Button size="lg" onClick={onStart}>
            <PlayIcon className="fill-current" />
            {progress.points > 0 ? 'Keep playing' : 'Start the festival'}
          </Button>
          <Button size="lg" variant="secondary" onClick={onBuddies}><UsersRoundIcon /> Buddies</Button>
        </div>
      </div>

      <div className="relative w-full max-w-3xl px-3">
        <Band buddies={bandFor(progress)} className="-mb-2 h-[clamp(5.5rem,19vh,10rem)] short:h-[19dvh]" />
        <div className="h-3 rounded-t-xl border-[3px] border-b-0 border-ink bg-primary" />
        <KeyPad onPress={play} className="h-[clamp(6rem,20vh,11rem)] short:h-[26dvh] pb-3" />
      </div>
    </main>
  )
}
