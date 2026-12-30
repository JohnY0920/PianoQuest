import { HomeIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BUDDY_USES, pianoAdvice, usesLeft } from '@/game/pianoBuddy'
import type { Progress } from '@/game/progress'

export function PianoBuddy({ progress, allowed, onHome }: { progress: Progress; allowed: boolean; onHome: () => void }) {
  const left = usesLeft(progress)
  const advice = allowed ? pianoAdvice(progress) : undefined
  return (
    <main className="min-h-dvh bg-paper p-3 pb-10 sm:p-5">
      <header className="mx-auto flex max-w-3xl flex-wrap items-center gap-3">
        <Button variant="secondary" onClick={onHome}><HomeIcon /> Home screen</Button>
        <h1 className="font-heading text-2xl sm:text-3xl">Piano buddy</h1>
      </header>
      <div className="mx-auto mt-5 flex max-w-3xl flex-col gap-3">
        {advice ? (
          <>
            <p>You can ask Piano buddy {BUDDY_USES} times a day. {left} {left === 1 ? 'use' : 'uses'} left today.</p>
            <section className="sticker rounded-2xl bg-white p-4">
              <h2 className="font-heading text-xl">Play next</h2>
              <p className="mt-1">{advice.nextWhy}</p>
            </section>
            <section className="sticker rounded-2xl bg-white p-4">
              <h2 className="font-heading text-xl">Practise this</h2>
              <p className="mt-1">{advice.practiceWhy}</p>
            </section>
          </>
        ) : (
          <p className="sticker rounded-2xl bg-white p-4 font-heading text-lg">Come back tomorrow. Piano buddy can help 3 times a day.</p>
        )}
      </div>
    </main>
  )
}
