import { afterEach, describe, expect, it, vi } from 'vitest'
import { handlePay, payMode } from './pay.ts'

const originalKey = process.env.STRIPE_SECRET_KEY
const originalVercel = process.env.VERCEL_ENV

afterEach(() => {
  if (originalKey === undefined) delete process.env.STRIPE_SECRET_KEY
  else process.env.STRIPE_SECRET_KEY = originalKey
  if (originalVercel === undefined) delete process.env.VERCEL_ENV
  else process.env.VERCEL_ENV = originalVercel
  vi.unstubAllGlobals()
})

describe('new player payment', () => {
  it('uses a local test payment when no Stripe key is set', async () => {
    delete process.env.STRIPE_SECRET_KEY
    delete process.env.VERCEL_ENV
    expect(payMode()).toBe('test')
    const paid = await handlePay(new Request('http://127.0.0.1/api/pay/test', {
      method: 'POST',
      headers: { 'sec-fetch-site': 'same-origin' },
    }))
    const body = await paid.json() as { sessionId: string; receipt: string }
    const checked = await handlePay(new Request('http://127.0.0.1/api/pay/check', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
      body: JSON.stringify(body),
    }))
    expect(await checked.json()).toEqual({ paid: true })
  })

  it('does not unlock a hosted site that has no Stripe key', async () => {
    delete process.env.STRIPE_SECRET_KEY
    process.env.VERCEL_ENV = 'production'
    expect(payMode()).toBe('unavailable')
    const response = await handlePay(new Request('https://www.pianoquest.online/api/pay/checkout', {
      method: 'POST',
      headers: { 'sec-fetch-site': 'same-origin' },
    }))
    expect(response.status).toBe(503)
  })

  it('sends Stripe back to the public site address', async () => {
    process.env.STRIPE_SECRET_KEY = 'sk_test_local'
    delete process.env.VERCEL_ENV
    const calls: string[] = []
    vi.stubGlobal('fetch', async (_url: string, init?: RequestInit) => {
      calls.push(String(init?.body ?? ''))
      return Response.json({ url: 'https://checkout.stripe.com/c/pay/cs_test_123' })
    })
    const response = await handlePay(new Request('https://localhost/api/pay/checkout', {
      method: 'POST',
      headers: {
        'sec-fetch-site': 'same-origin',
        host: 'www.pianoquest.online',
        'x-forwarded-host': 'www.pianoquest.online',
        'x-forwarded-proto': 'https',
      },
    }))
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ url: 'https://checkout.stripe.com/c/pay/cs_test_123' })
    expect(calls[0]).toContain(encodeURIComponent('https://www.pianoquest.online/?session_id={CHECKOUT_SESSION_ID}'))
  })

  it('refuses a cross-site payment request', async () => {
    delete process.env.STRIPE_SECRET_KEY
    delete process.env.VERCEL_ENV
    const response = await handlePay(new Request('http://127.0.0.1/api/pay/test', {
      method: 'POST',
      headers: { 'sec-fetch-site': 'cross-site' },
    }))
    expect(response.status).toBe(403)
  })
})
