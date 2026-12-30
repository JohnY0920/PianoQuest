import { HomeIcon, SendIcon } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Momo } from '@/components/art/Characters'
import { Button } from '@/components/ui/button'
import { BUDDY_USES, buddyReply, usesLeft } from '@/game/pianoBuddy'
import type { Progress } from '@/game/progress'

interface ChatLine {
  from: 'buddy' | 'you'
  text: string
}

export function PianoBuddy({ progress, onAsk, onHome }: {
  progress: Progress
  /** Spends one use when the player sends a message. Opening the chat does not. */
  onAsk: () => boolean
  onHome: () => void
}) {
  const left = usesLeft(progress)
  const [draft, setDraft] = useState('')
  const [lines, setLines] = useState<ChatLine[]>([{
    from: 'buddy',
    text: left === 0
      ? 'Come back tomorrow. I can chat 3 times a day.'
      : `Hi! I’m Momo, your piano buddy. Ask me what to play, or which song to practise. Just looking doesn’t use a turn. You can chat ${left} ${left === 1 ? 'time' : 'times'} today.`,
  }])

  const send = (event: FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setDraft('')
    if (!onAsk()) {
      setLines((current) => [...current, { from: 'you', text }, { from: 'buddy', text: 'Come back tomorrow. I can chat 3 times a day.' }])
      return
    }
    setLines((current) => [...current, { from: 'you', text }, { from: 'buddy', text: buddyReply(progress, text) }])
  }

  return (
    <main className="flex min-h-dvh flex-col bg-blossom p-3 pb-4 sm:p-5">
      <header className="mx-auto flex w-full max-w-3xl flex-wrap items-center gap-3">
        <Button variant="secondary" onClick={onHome}><HomeIcon /> Home screen</Button>
        <h1 className="font-heading text-2xl sm:text-3xl">Piano buddy</h1>
      </header>

      <section className="mx-auto mt-4 flex w-full max-w-3xl flex-1 flex-col rounded-3xl border-[3px] border-ink bg-paper p-3 sm:p-4">
        <div className="flex items-center gap-3 border-b-[3px] border-ink pb-3">
          <Momo className="size-20 shrink-0 sm:size-24" />
          <div>
            <p className="font-heading text-xl">Momo</p>
            <p className="text-sm text-muted-foreground">{left} of {BUDDY_USES} chats left today</p>
          </div>
        </div>

        <ol className="mt-3 flex flex-1 flex-col gap-3 overflow-y-auto" aria-live="polite">
          {lines.map((line, index) => (
            <li key={index} className={line.from === 'buddy' ? 'flex items-end gap-2' : 'flex justify-end'}>
              {line.from === 'buddy' && <Momo className="size-10 shrink-0" />}
              <p className={line.from === 'buddy'
                ? 'max-w-[85%] rounded-2xl rounded-bl-md border-[3px] border-ink bg-white px-3 py-2'
                : 'max-w-[85%] rounded-2xl rounded-br-md border-[3px] border-ink bg-gold px-3 py-2'}>
                {line.text}
              </p>
            </li>
          ))}
        </ol>

        <form onSubmit={send} className="mt-3 flex gap-2">
          <label className="sr-only" htmlFor="piano-buddy-message">Message for Momo</label>
          <input
            id="piano-buddy-message"
            value={draft}
            maxLength={120}
            placeholder={left === 0 ? 'Come back tomorrow' : 'Ask Momo what to do'}
            disabled={left === 0}
            onChange={(event) => setDraft(event.target.value)}
            className="h-12 min-w-0 flex-1 rounded-2xl border-[3px] border-ink bg-white px-4 outline-none focus-visible:ring-4 focus-visible:ring-ring disabled:opacity-60"
          />
          <Button type="submit" disabled={left === 0 || draft.trim().length === 0} aria-label="Send"><SendIcon /> Send</Button>
        </form>
      </section>
    </main>
  )
}
