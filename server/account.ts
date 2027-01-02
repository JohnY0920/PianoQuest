import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { get, put } from '@vercel/blob'
import { paidCheckout, sessionEmail } from './pay.ts'

interface SavedGame {
  name: string
  [key: string]: unknown
}

const CODE_MS = 10 * 60 * 1000
const RESEND_MS = 60 * 1000
const SESSION_MS = 180 * 24 * 60 * 60 * 1000
const LOCAL_SECRET = 'piano-quest-local-account'

export type MailMode = 'resend' | 'local' | 'unavailable'
type Intent = 'free' | 'paid' | 'restore'

interface Account {
  email: string
  access: 'free' | 'paid'
  progress: SavedGame | null
  updatedAt: number
}

interface PendingCode {
  email: string
  codeHash: string
  intent: Intent
  expiresAt: number
  sentAt: number
  attempts: number
}

interface LoginSession {
  email: string
  expiresAt: number
}

export function mailMode(): MailMode {
  if (process.env.RESEND_API_KEY) return 'resend'
  if (!process.env.VERCEL_ENV) return 'local'
  return 'unavailable'
}

function secret() {
  return process.env.RESEND_API_KEY || process.env.STRIPE_SECRET_KEY || LOCAL_SECRET
}

function blockedWrite(request: Request) {
  const site = request.headers.get('sec-fetch-site')
  return site !== null && site !== 'same-origin' && site !== 'none'
}

export function cleanEmail(value: string) {
  const email = value.trim().toLowerCase()
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 120 ? email : ''
}

function hash(value: string) {
  return createHmac('sha256', secret()).update(value).digest('hex')
}

function sameHash(left: string, right: string) {
  const a = Buffer.from(left)
  const b = Buffer.from(right)
  return a.length === b.length && timingSafeEqual(a, b)
}

function emailKey(email: string) {
  return hash(`email:${email}`)
}

function blobReady() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN)
}

function localPath(kind: string, key: string) {
  return join(process.cwd(), '.data', 'accounts', kind, `${key}.json`)
}

async function readJson<T>(kind: string, key: string): Promise<T | null> {
  if (blobReady()) {
    const found = await get(`${kind}/${key}.json`, { access: 'private', useCache: false })
    if (!found || found.statusCode === 304 || !found.stream) return null
    return JSON.parse(await new Response(found.stream).text()) as T
  }
  try {
    return JSON.parse(await readFile(localPath(kind, key), 'utf8')) as T
  } catch {
    return null
  }
}

async function writeJson(kind: string, key: string, value: unknown) {
  const body = JSON.stringify(value)
  if (blobReady()) {
    await put(`${kind}/${key}.json`, body, {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 60,
    })
    return
  }
  const path = localPath(kind, key)
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, body)
}

async function sendCode(email: string, code: string) {
  const from = process.env.RESEND_FROM || 'Piano Quest <beth.t@example.com>'
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: 'Your Piano Quest code',
      text: `Your Piano Quest code is ${code}. It expires in 10 minutes.`,
    }),
  })
  if (!response.ok) throw new Error('Could not send the email code.')
}

function bearer(request: Request) {
  const header = request.headers.get('authorization') ?? ''
  return header.startsWith('Bearer ') ? header.slice(7) : ''
}

async function sessionFor(token: string) {
  if (!/^[a-f0-9]{64}$/.test(token)) return null
  const session = await readJson<LoginSession>('sessions', hash(`session:${token}`))
  if (!session || session.expiresAt < Date.now()) return null
  return session
}

function savedGame(value: unknown): SavedGame | null {
  if (!value || typeof value !== 'object') return null
  const name = 'name' in value && typeof value.name === 'string' ? value.name.trim().slice(0, 16) : ''
  if (!name) return null
  return { ...(value as Record<string, unknown>), name }
}

async function readBody(request: Request) {
  try {
    const body: unknown = await request.json()
    return body && typeof body === 'object' ? body as Record<string, unknown> : null
  } catch {
    return null
  }
}

export async function handleAccount(request: Request): Promise<Response> {
  const url = new URL(request.url)
  if (request.method === 'GET' && url.pathname.endsWith('/api/account')) {
    return Response.json({ mail: mailMode() })
  }

  if (request.method === 'GET' && url.pathname.endsWith('/api/account/me')) {
    const session = await sessionFor(bearer(request))
    if (!session) return Response.json({ error: 'Sign in again.' }, { status: 401 })
    const account = await readJson<Account>('players', emailKey(session.email))
    if (!account) return Response.json({ error: 'Sign in again.' }, { status: 401 })
    return Response.json({ email: account.email, access: account.access, progress: account.progress })
  }

  if (request.method !== 'POST') return Response.json({ error: 'Use GET or POST.' }, { status: 405 })
  if (blockedWrite(request)) return Response.json({ error: 'This sign-in only accepts requests from the game.' }, { status: 403 })

  if (url.pathname.endsWith('/api/account/save')) {
    const session = await sessionFor(bearer(request))
    if (!session) return Response.json({ error: 'Sign in again.' }, { status: 401 })
    const body = await readBody(request)
    if (!body) return Response.json({ error: 'Send the saved game.' }, { status: 400 })
    const account = await readJson<Account>('players', emailKey(session.email))
    if (!account) return Response.json({ error: 'Sign in again.' }, { status: 401 })
    account.progress = savedGame(body.progress)
    account.updatedAt = Date.now()
    await writeJson('players', emailKey(session.email), account)
    return Response.json({ saved: true })
  }

  if (url.pathname.endsWith('/api/account/start')) {
    if (mailMode() === 'unavailable') return Response.json({ error: 'Email codes are not set up yet.' }, { status: 503 })
    const body = await readBody(request)
    const email = cleanEmail(typeof body?.email === 'string' ? body.email : '')
    const intent = body?.intent
    if (!email || (intent !== 'free' && intent !== 'paid' && intent !== 'restore')) {
      return Response.json({ error: 'Type the email for this game.' }, { status: 400 })
    }
    const existing = await readJson<Account>('players', emailKey(email))
    if (intent === 'restore' && !existing) {
      return Response.json({ error: 'No saved game uses this email. Open the device that already has the game and save this email there first.' }, { status: 404 })
    }
    if (intent === 'free' && existing?.access === 'paid') {
      return Response.json({ error: 'This email already paid. Use I already have an account.' }, { status: 409 })
    }
    if (intent === 'paid') {
      const sessionId = typeof body?.sessionId === 'string' ? body.sessionId : ''
      const receipt = typeof body?.receipt === 'string' ? body.receipt : ''
      const paid = await paidCheckout(sessionId, receipt)
      if (!paid) return Response.json({ error: 'Pay $5 before saving this email.' }, { status: 402 })
      const paidEmail = sessionEmail(paid)
      if (paidEmail && paidEmail !== email) return Response.json({ error: 'Use the same email as the payment.' }, { status: 400 })
    }
    const previous = await readJson<PendingCode>('codes', emailKey(email))
    if (previous && previous.expiresAt > Date.now() && Date.now() - previous.sentAt < RESEND_MS) {
      return Response.json({ error: 'Wait a minute before asking for another code.' }, { status: 429 })
    }
    const code = String(randomBytes(4).readUInt32BE(0) % 1000000).padStart(6, '0')
    const pending: PendingCode = {
      email,
      codeHash: hash(`code:${email}:${code}`),
      intent,
      expiresAt: Date.now() + CODE_MS,
      sentAt: Date.now(),
      attempts: 0,
    }
    await writeJson('codes', emailKey(email), pending)
    if (mailMode() === 'resend') {
      try {
        await sendCode(email, code)
      } catch (error) {
        return Response.json({ error: error instanceof Error ? error.message : 'Could not send the email code.' }, { status: 502 })
      }
      return Response.json({ sent: true })
    }
    return Response.json({ sent: true, devCode: code })
  }

  if (url.pathname.endsWith('/api/account/confirm')) {
    const body = await readBody(request)
    const email = cleanEmail(typeof body?.email === 'string' ? body.email : '')
    const code = typeof body?.code === 'string' ? body.code.trim() : ''
    if (!email || !/^\d{6}$/.test(code)) return Response.json({ error: 'Type the 6-digit code from the email.' }, { status: 400 })
    const pending = await readJson<PendingCode>('codes', emailKey(email))
    if (!pending || pending.expiresAt < Date.now()) return Response.json({ error: 'That code has expired. Ask for a new one.' }, { status: 400 })
    if (pending.attempts >= 5) return Response.json({ error: 'That code has expired. Ask for a new one.' }, { status: 400 })
    if (!sameHash(pending.codeHash, hash(`code:${email}:${code}`))) {
      pending.attempts += 1
      await writeJson('codes', emailKey(email), pending)
      return Response.json({ error: 'That code is not right.' }, { status: 400 })
    }
    const key = emailKey(email)
    const existing = await readJson<Account>('players', key)
    if (pending.intent === 'restore' && !existing) return Response.json({ error: 'No saved game uses this email.' }, { status: 404 })
    const incoming = savedGame(body?.progress)
    const account: Account = existing ?? {
      email,
      access: pending.intent === 'paid' ? 'paid' : 'free',
      progress: null,
      updatedAt: Date.now(),
    }
    if (pending.intent === 'paid') account.access = 'paid'
    if (!account.progress && incoming?.name) account.progress = incoming
    account.updatedAt = Date.now()
    await writeJson('players', key, account)
    await writeJson('codes', key, { ...pending, expiresAt: 0, codeHash: '' })
    const token = randomBytes(32).toString('hex')
    await writeJson('sessions', hash(`session:${token}`), { email, expiresAt: Date.now() + SESSION_MS } satisfies LoginSession)
    return Response.json({ token, email, access: account.access, progress: account.progress })
  }

  return Response.json({ error: 'Unknown account request.' }, { status: 404 })
}
