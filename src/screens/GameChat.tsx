import { HomeIcon, RefreshCwIcon, SendIcon } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'

interface ChatMessage {
  id: string
  name: string
  text: string
  at: number
}

const ROOM_KEY = 'piano-quest:chat-room'

function cleanRoom(value: string) {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8)
}

export function GameChat({ name, onHome }: { name: string; onHome: () => void }) {
  const [draftRoom, setDraftRoom] = useState(() => localStorage.getItem(ROOM_KEY) ?? '')
  const [room, setRoom] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const load = async (code: string) => {
    setLoading(true)
    try {
      const response = await fetch(`/api/chat?room=${encodeURIComponent(code)}`)
      const body = await response.json() as { messages?: ChatMessage[]; error?: string }
      if (!response.ok) throw new Error(body.error ?? 'The chat could not load.')
      setMessages(body.messages ?? [])
      setError('')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The chat could not load.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!room) return
    const timer = window.setInterval(() => { void load(room) }, 10000)
    return () => window.clearInterval(timer)
  }, [room])

  const join = (event: FormEvent) => {
    event.preventDefault()
    const code = cleanRoom(draftRoom)
    if (code.length < 4) {
      setError('Use a room code with 4 to 8 letters or numbers.')
      return
    }
    localStorage.setItem(ROOM_KEY, code)
    setMessages([])
    setRoom(code)
    void load(code)
  }

  const send = async (event: FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text || !room) return
    setDraft('')
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ room, name, text }),
      })
      const body = await response.json() as { messages?: ChatMessage[]; error?: string }
      if (!response.ok) throw new Error(body.error ?? 'The message could not be sent.')
      setMessages(body.messages ?? [])
      setError('')
    } catch (cause) {
      setDraft(text)
      setError(cause instanceof Error ? cause.message : 'The message could not be sent.')
    }
  }

  return (
    <main className="flex min-h-dvh flex-col bg-blossom p-3 pb-4 sm:p-5">
      <header className="mx-auto flex w-full max-w-3xl flex-wrap items-center gap-3">
        <Button variant="secondary" onClick={onHome}><HomeIcon /> Home screen</Button>
        <h1 className="font-heading text-2xl sm:text-3xl">Game chat</h1>
      </header>

      <section className="mx-auto mt-4 flex w-full max-w-3xl flex-1 flex-col rounded-3xl border-[3px] border-ink bg-paper p-3 sm:p-4">
        {!room ? (
          <form onSubmit={join} className="flex flex-col gap-3">
            <p>Join a room with a code. Other players who type the same code can see the messages, and the room stays there later.</p>
            <label className="font-heading" htmlFor="chat-room">Room code</label>
            <input
              id="chat-room"
              value={draftRoom}
              maxLength={8}
              autoCapitalize="characters"
              onChange={(event) => setDraftRoom(cleanRoom(event.target.value))}
              className="h-12 rounded-2xl border-[3px] border-ink bg-white px-4 text-lg outline-none focus-visible:ring-4 focus-visible:ring-ring"
            />
            <Button type="submit" size="lg">Join room</Button>
            {error && <p role="alert" className="rounded-2xl border-[3px] border-ink bg-gold px-3 py-2">{error}</p>}
          </form>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2 border-b-[3px] border-ink pb-3">
              <p className="font-heading text-xl">Room {room}</p>
              <p className="text-sm text-muted-foreground">Chatting as {name}</p>
              <Button variant="secondary" className="ml-auto" onClick={() => { setRoom(''); setMessages([]) }}>Change room</Button>
              <Button variant="secondary" onClick={() => void load(room)} aria-label="Refresh messages"><RefreshCwIcon /> Refresh</Button>
            </div>
            {error && <p role="alert" className="mt-3 rounded-2xl border-[3px] border-ink bg-gold px-3 py-2">{error}</p>}
            <ol className="mt-3 flex flex-1 flex-col gap-3 overflow-y-auto" aria-live="polite">
              {messages.length === 0 && !loading && <li className="text-muted-foreground">No messages yet. Say hi!</li>}
              {loading && messages.length === 0 && <li className="text-muted-foreground">Loading messages…</li>}
              {messages.map((message) => (
                <li key={message.id} className={message.name === name ? 'flex justify-end' : 'flex'}>
                  <p className={message.name === name
                    ? 'max-w-[85%] rounded-2xl rounded-br-md border-[3px] border-ink bg-gold px-3 py-2'
                    : 'max-w-[85%] rounded-2xl rounded-bl-md border-[3px] border-ink bg-white px-3 py-2'}>
                    <strong className="block font-heading font-normal">{message.name}</strong>
                    {message.text}
                  </p>
                </li>
              ))}
            </ol>
            <form onSubmit={send} className="mt-3 flex gap-2">
              <label className="sr-only" htmlFor="game-chat-message">Message</label>
              <input
                id="game-chat-message"
                value={draft}
                maxLength={120}
                placeholder="Say something nice"
                onChange={(event) => setDraft(event.target.value)}
                className="h-12 min-w-0 flex-1 rounded-2xl border-[3px] border-ink bg-white px-4 outline-none focus-visible:ring-4 focus-visible:ring-ring"
              />
              <Button type="submit" disabled={draft.trim().length === 0} aria-label="Send"><SendIcon /> Send</Button>
            </form>
          </>
        )}
      </section>
    </main>
  )
}
