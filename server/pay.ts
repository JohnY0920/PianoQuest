import { createHmac, timingSafeEqual } from 'node:crypto'

const PRICE_CENTS = 500
const CURRENCY = 'usd'
const TEST_SECRET = 'piano-quest-local-test'

export type PayMode = 'stripe' | 'test' | 'unavailable'

function stripeKey() {
  return process.env.STRIPE_SECRET_KEY ?? ''
}

function testPayAllowed() {
  return !stripeKey() && !process.env.VERCEL_ENV
}

export function payMode(): PayMode {
  if (stripeKey()) return 'stripe'
  if (testPayAllowed()) return 'test'
  return 'unavailable'
}

function signingSecret() {
  return stripeKey() || TEST_SECRET
}

function blockedWrite(request: Request) {
  const site = request.headers.get('sec-fetch-site')
  return site !== null && site !== 'same-origin' && site !== 'none'
}

function sign(sessionId: string) {
  return createHmac('sha256', signingSecret()).update(sessionId).digest('hex')
}

function receiptOk(sessionId: string, receipt: string) {
  const expected = Buffer.from(sign(sessionId))
  const given = Buffer.from(receipt)
  return expected.length === given.length && timingSafeEqual(expected, given)
}

function originOf(request: Request) {
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  const proto = request.headers.get('x-forwarded-proto')
  if (host && !host.includes('/') && !host.includes(' ')) {
    const scheme = proto === 'http' || proto === 'https'
      ? proto
      : host.startsWith('127.0.0.1') || host.startsWith('localhost') ? 'http' : 'https'
    return `${scheme}://${host}`
  }
  return new URL(request.url).origin
}

async function stripe(path: string, body?: URLSearchParams) {
  const response = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      authorization: `Bearer ${stripeKey()}`,
      ...(body ? { 'content-type': 'application/x-www-form-urlencoded' } : {}),
    },
    body,
  })
  const data = await response.json() as Record<string, unknown>
  if (!response.ok) {
    const message = typeof data.error === 'object' && data.error && 'message' in data.error && typeof data.error.message === 'string'
      ? data.error.message
      : 'Stripe could not start the payment.'
    throw new Error(message)
  }
  return data
}

async function paidSession(sessionId: string) {
  if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return null
  const session = await stripe(`checkout/sessions/${sessionId}`)
  const paid = session.payment_status === 'paid' && session.amount_total === PRICE_CENTS && session.currency === CURRENCY
  return paid ? session : null
}

export function sessionEmail(session: Record<string, unknown>) {
  const details = session.customer_details
  if (!details || typeof details !== 'object' || !('email' in details) || typeof details.email !== 'string') return ''
  return details.email.trim().toLowerCase()
}

export async function paidCheckout(sessionId: string, receipt: string) {
  if (!receiptOk(sessionId, receipt)) return null
  if (payMode() === 'stripe') return paidSession(sessionId)
  if (payMode() === 'test' && sessionId.startsWith('cs_test_local_')) return { id: sessionId }
  return null
}

export async function handlePay(request: Request): Promise<Response> {
  const url = new URL(request.url)
  if (request.method === 'GET' && url.pathname.endsWith('/api/pay')) {
    return Response.json({ price: 5, currency: CURRENCY, mode: payMode() })
  }

  if (request.method === 'GET' && url.pathname.endsWith('/api/pay/verify')) {
    const sessionId = url.searchParams.get('session_id') ?? ''
    if (payMode() !== 'stripe') return Response.json({ error: 'Card payment is not set up.' }, { status: 503 })
    try {
      const session = await paidSession(sessionId)
      if (!session) return Response.json({ error: 'That payment is not finished.' }, { status: 402 })
      return Response.json({ paid: true, sessionId, receipt: sign(sessionId), email: sessionEmail(session) })
    } catch (error) {
      return Response.json({ error: error instanceof Error ? error.message : 'Could not check the payment.' }, { status: 502 })
    }
  }

  if (request.method !== 'POST') return Response.json({ error: 'Use GET or POST.' }, { status: 405 })
  if (blockedWrite(request)) return Response.json({ error: 'This payment only accepts requests from the game.' }, { status: 403 })

  if (url.pathname.endsWith('/api/pay/checkout')) {
    if (payMode() === 'unavailable') return Response.json({ error: 'Card payment is not set up yet.' }, { status: 503 })
    if (payMode() === 'test') return Response.json({ test: true })
    try {
      const origin = originOf(request)
      const session = await stripe('checkout/sessions', new URLSearchParams({
        mode: 'payment',
        success_url: `${origin}/?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/?paid=0`,
        'line_items[0][quantity]': '1',
        'line_items[0][price_data][currency]': CURRENCY,
        'line_items[0][price_data][unit_amount]': String(PRICE_CENTS),
        'line_items[0][price_data][product_data][name]': 'Piano Quest',
      }))
      if (typeof session.url !== 'string') return Response.json({ error: 'Stripe did not return a payment page.' }, { status: 502 })
      return Response.json({ url: session.url })
    } catch (error) {
      return Response.json({ error: error instanceof Error ? error.message : 'Could not start the payment.' }, { status: 502 })
    }
  }

  if (url.pathname.endsWith('/api/pay/test')) {
    if (payMode() !== 'test') return Response.json({ error: 'Test payment is only for this computer.' }, { status: 403 })
    const sessionId = `cs_test_local_${Date.now()}`
    return Response.json({ paid: true, sessionId, receipt: sign(sessionId) })
  }

  if (url.pathname.endsWith('/api/pay/check')) {
    let body: unknown
    try {
      body = await request.json()
    } catch {
      return Response.json({ paid: false }, { status: 400 })
    }
    if (!body || typeof body !== 'object') return Response.json({ paid: false }, { status: 400 })
    const { sessionId, receipt } = body as Record<string, unknown>
    if (typeof sessionId !== 'string' || typeof receipt !== 'string' || !receiptOk(sessionId, receipt)) {
      return Response.json({ paid: false })
    }
    if (payMode() === 'stripe') {
      try {
        if (!await paidSession(sessionId)) return Response.json({ paid: false })
      } catch {
        return Response.json({ paid: false }, { status: 502 })
      }
    } else if (payMode() !== 'test' || !sessionId.startsWith('cs_test_local_')) {
      return Response.json({ paid: false })
    }
    return Response.json({ paid: true })
  }

  return Response.json({ error: 'Unknown payment request.' }, { status: 404 })
}
