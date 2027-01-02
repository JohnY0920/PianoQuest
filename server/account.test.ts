import { mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { handleAccount } from './account.ts'
import { handlePay } from './pay.ts'

const originalVercel = process.env.VERCEL_ENV
const originalResend = process.env.RESEND_API_KEY
const originalCwd = process.cwd()

afterEach(() => {
  if (originalVercel === undefined) delete process.env.VERCEL_ENV
  else process.env.VERCEL_ENV = originalVercel
  if (originalResend === undefined) delete process.env.RESEND_API_KEY
  else process.env.RESEND_API_KEY = originalResend
  process.chdir(originalCwd)
})

async function withTempDir() {
  const dir = await mkdtemp(join(tmpdir(), 'piano-account-'))
  process.chdir(dir)
  delete process.env.VERCEL_ENV
  delete process.env.RESEND_API_KEY
  delete process.env.BLOB_READ_WRITE_TOKEN
}

describe('email restore', () => {
  it('saves a free player and restores the same progress on another visit', async () => {
    await withTempDir()
    const started = await handleAccount(new Request('http://127.0.0.1/api/account/start', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
      body: JSON.stringify({ email: 'Mina@Example.com', intent: 'free' }),
    }))
    const startBody = await started.json() as { devCode: string }
    const confirmed = await handleAccount(new Request('http://127.0.0.1/api/account/confirm', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
      body: JSON.stringify({
        email: 'mina@example.com',
        code: startBody.devCode,
        progress: { name: 'Mina', points: 1200, best: {}, misses: {}, resting: [], muted: false },
      }),
    }))
    const account = await confirmed.json() as { token: string; access: string; progress: { name: string; points: number } }
    expect(account.access).toBe('free')
    expect(account.progress).toMatchObject({ name: 'Mina', points: 1200 })

    const again = await handleAccount(new Request('http://127.0.0.1/api/account/start', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
      body: JSON.stringify({ email: 'mina@example.com', intent: 'restore' }),
    }))
    const againBody = await again.json() as { devCode: string }
    const restored = await handleAccount(new Request('http://127.0.0.1/api/account/confirm', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
      body: JSON.stringify({ email: 'mina@example.com', code: againBody.devCode }),
    }))
    expect(await restored.json()).toMatchObject({ access: 'free', progress: { name: 'Mina', points: 1200 } })
  })

  it('keeps a paid test player after the email code', async () => {
    await withTempDir()
    const paid = await handlePay(new Request('http://127.0.0.1/api/pay/test', {
      method: 'POST',
      headers: { 'sec-fetch-site': 'same-origin' },
    }))
    const pass = await paid.json() as { sessionId: string; receipt: string }
    const started = await handleAccount(new Request('http://127.0.0.1/api/account/start', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
      body: JSON.stringify({ email: 'kai@example.com', intent: 'paid', ...pass }),
    }))
    expect(started.status).toBe(200)
    const startBody = await started.json() as { devCode: string }
    const confirmed = await handleAccount(new Request('http://127.0.0.1/api/account/confirm', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
      body: JSON.stringify({ email: 'kai@example.com', code: startBody.devCode, progress: { name: 'Kai', points: 0 } }),
    }))
    expect(await confirmed.json()).toMatchObject({ access: 'paid', progress: { name: 'Kai' } })
  })

  it('does not send codes on a hosted site with no Resend key', async () => {
    process.env.VERCEL_ENV = 'production'
    delete process.env.RESEND_API_KEY
    const response = await handleAccount(new Request('https://www.pianoquest.online/api/account/start', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
      body: JSON.stringify({ email: 'mina@example.com', intent: 'restore' }),
    }))
    expect(response.status).toBe(503)
  })
})
