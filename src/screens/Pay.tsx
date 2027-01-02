import { useEffect, useState } from 'react'
import { Scenery } from '@/components/art/Scenery'
import { Button } from '@/components/ui/button'

type PayMode = 'stripe' | 'test' | 'unavailable'

export function PayScreen({ onPaid, onRestore }: { onPaid: (sessionId: string, receipt: string) => void; onRestore: () => void }) {
  const [mode, setMode] = useState<PayMode | 'loading'>('loading')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    fetch('/api/pay')
      .then(async (response) => {
        const body = await response.json() as { mode?: PayMode }
        if (!cancelled) setMode(body.mode ?? 'unavailable')
      })
      .catch(() => {
        if (!cancelled) {
          setMode('unavailable')
          setError('Could not check the payment.')
        }
      })
    return () => { cancelled = true }
  }, [])

  const pay = async () => {
    setBusy(true)
    setError('')
    try {
      if (mode === 'test') {
        const response = await fetch('/api/pay/test', { method: 'POST' })
        const body = await response.json() as { sessionId?: string; receipt?: string; error?: string }
        if (!response.ok || !body.sessionId || !body.receipt) throw new Error(body.error ?? 'Test payment failed.')
        onPaid(body.sessionId, body.receipt)
        return
      }
      const response = await fetch('/api/pay/checkout', { method: 'POST' })
      const body = await response.json() as { url?: string; error?: string }
      if (!response.ok || !body.url) throw new Error(body.error ?? 'Could not start the payment.')
      window.location.assign(body.url)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not start the payment.')
      setBusy(false)
    }
  }

  return (
    <main className="relative grid min-h-dvh place-items-center p-4">
      <Scenery world="forest" className="absolute inset-0 size-full" />
      <section className="sticker relative flex w-full max-w-md flex-col gap-4 rounded-3xl bg-paper p-6 text-center">
        <h1 className="font-heading text-3xl">Piano Quest is $5</h1>
        <p>New players pay $5 before they can play. If this device already has a saved game, you can keep playing for free.</p>
        {mode === 'test' && <p>This computer is using a test payment. No real money is charged.</p>}
        {mode === 'unavailable' && <p>Card payment is not set up yet, so a new player cannot pay on this site.</p>}
        {error && <p className="font-heading text-primary">{error}</p>}
        <Button size="lg" disabled={busy || mode === 'loading' || mode === 'unavailable'} onClick={() => { void pay() }}>
          {mode === 'test' ? 'Pay $5 test' : 'Pay $5'}
        </Button>
        <Button size="lg" variant="secondary" onClick={onRestore}>I already have an account</Button>
      </section>
    </main>
  )
}
