import { useState, type FormEvent } from 'react'
import { Scenery } from '@/components/art/Scenery'
import { Button } from '@/components/ui/button'
import type { Progress } from '@/game/progress'

type Intent = 'free' | 'paid' | 'restore'

export function EmailScreen({
  intent,
  initialEmail,
  progress,
  sessionId,
  receipt,
  onDone,
  onBack,
}: {
  intent: Intent
  initialEmail?: string
  progress?: Progress
  sessionId?: string
  receipt?: string
  onDone: (result: { token: string; email: string; access: 'free' | 'paid'; progress: Progress | null }) => void
  onBack?: () => void
}) {
  const [email, setEmail] = useState(initialEmail ?? '')
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const [devCode, setDevCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const start = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const response = await fetch('/api/account/start', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, intent, sessionId, receipt }),
      })
      const body = await response.json() as { devCode?: string; error?: string }
      if (!response.ok) throw new Error(body.error ?? 'Could not send the code.')
      setDevCode(body.devCode ?? '')
      setSent(true)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not send the code.')
    }
    setBusy(false)
  }

  const confirm = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const response = await fetch('/api/account/confirm', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, code, progress }),
      })
      const body = await response.json() as { token?: string; email?: string; access?: 'free' | 'paid'; progress?: Progress | null; error?: string }
      if (!response.ok || !body.token || !body.email || !body.access) throw new Error(body.error ?? 'Could not check the code.')
      onDone({ token: body.token, email: body.email, access: body.access, progress: body.progress ?? null })
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not check the code.')
      setBusy(false)
    }
  }

  const title = intent === 'restore' ? 'Open your saved game' : 'Save an email'
  const copy = intent === 'restore'
    ? 'Type the email saved with this game. We will send a 6-digit code.'
    : intent === 'paid'
      ? 'Save the email from the payment. The code lets you open this game on another device.'
      : 'This device already has a saved game, so you stay free. Save an email so you can open it on another device.'

  return (
    <main className="relative grid min-h-dvh place-items-center p-4">
      <Scenery world="forest" className="absolute inset-0 size-full" />
      <form onSubmit={(event) => { void (sent ? confirm(event) : start(event)) }} className="sticker relative flex w-full max-w-md flex-col gap-4 rounded-3xl bg-paper p-6 text-center">
        <h1 className="font-heading text-3xl">{title}</h1>
        <p>{copy}</p>
        {devCode && <p>This computer shows the code here: {devCode}</p>}
        {error && <p className="font-heading text-primary">{error}</p>}
        <label className="text-left font-heading" htmlFor="player-email">Email</label>
        <input
          id="player-email"
          type="email"
          value={email}
          autoComplete="email"
          readOnly={Boolean(initialEmail) || sent}
          onChange={(event) => setEmail(event.target.value)}
          className="h-12 rounded-2xl border-[3px] border-ink bg-white px-4 text-lg outline-none focus-visible:ring-4 focus-visible:ring-ring"
        />
        {sent && (
          <>
            <label className="text-left font-heading" htmlFor="player-code">6-digit code</label>
            <input
              id="player-code"
              inputMode="numeric"
              value={code}
              maxLength={6}
              autoComplete="one-time-code"
              onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
              className="h-12 rounded-2xl border-[3px] border-ink bg-white px-4 text-lg outline-none focus-visible:ring-4 focus-visible:ring-ring"
            />
          </>
        )}
        <Button type="submit" size="lg" disabled={busy || !email || (sent && code.length !== 6)}>
          {sent ? 'Open the game' : 'Send the code'}
        </Button>
        {onBack && <Button type="button" variant="secondary" onClick={onBack}>Back</Button>}
      </form>
    </main>
  )
}
