import { useState, type FormEvent } from 'react'
import { Scenery } from '@/components/art/Scenery'
import { Button } from '@/components/ui/button'
import { cleanName } from '@/game/progress'

export function NameScreen({ onSave }: { onSave: (name: string) => void }) {
  const [name, setName] = useState('')
  const ready = cleanName(name).length > 0
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (ready) onSave(cleanName(name))
  }
  return (
    <main className="relative grid min-h-dvh place-items-center p-4">
      <Scenery world="forest" className="absolute inset-0 size-full" />
      <form onSubmit={submit} className="sticker relative flex w-full max-w-md flex-col gap-4 rounded-3xl bg-paper p-6 text-center">
        <h1 className="font-heading text-3xl">What is your name?</h1>
        <p>Piano Quest will remember it with your email, so you can open it on another device.</p>
        <label className="text-left font-heading" htmlFor="player-name">Your name</label>
        <input
          id="player-name"
          value={name}
          maxLength={16}
          autoComplete="nickname"
          onChange={(event) => setName(event.target.value)}
          className="h-12 rounded-2xl border-[3px] border-ink bg-white px-4 text-lg outline-none focus-visible:ring-4 focus-visible:ring-ring"
        />
        <Button type="submit" size="lg" disabled={!ready}>Start</Button>
      </form>
    </main>
  )
}
