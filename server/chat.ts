import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { get, put } from '@vercel/blob'

export interface ChatMessage {
  id: string
  name: string
  text: string
  at: number
}

const ROOM = /^[A-Z0-9]{4,8}$/
const NAME_LIMIT = 16
const TEXT_LIMIT = 120
const KEEP = 200

export function cleanRoom(value: string) {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8)
}

export function cleanChatName(value: string) {
  return value.replace(/\s+/g, ' ').trim().slice(0, NAME_LIMIT)
}

export function cleanChatText(value: string) {
  return value.replace(/\s+/g, ' ').trim().slice(0, TEXT_LIMIT)
}

function roomPath(room: string) {
  return `rooms/${room}.json`
}

function localPath(room: string) {
  return join(process.cwd(), '.data', 'chat', `${room}.json`)
}

function blobReady() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN)
}

async function readMessages(room: string): Promise<ChatMessage[]> {
  if (blobReady()) {
    const found = await get(roomPath(room), { access: 'private', useCache: false })
    if (!found || found.statusCode === 304 || !found.stream) return []
    const text = await new Response(found.stream).text()
    return parseMessages(text)
  }
  try {
    return parseMessages(await readFile(localPath(room), 'utf8'))
  } catch {
    return []
  }
}

async function writeMessages(room: string, messages: ChatMessage[]) {
  const body = JSON.stringify(messages)
  if (blobReady()) {
    await put(roomPath(room), body, {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 60,
    })
    return
  }
  const path = localPath(room)
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, body)
}

function parseMessages(raw: string): ChatMessage[] {
  try {
    const value: unknown = JSON.parse(raw)
    if (!Array.isArray(value)) return []
    return value.flatMap((item) => {
      if (!item || typeof item !== 'object') return []
      const { id, name, text, at } = item as Record<string, unknown>
      if (typeof id !== 'string' || typeof name !== 'string' || typeof text !== 'string' || typeof at !== 'number') return []
      return [{ id, name: cleanChatName(name), text: cleanChatText(text), at }]
    }).filter((item) => item.name && item.text)
  } catch {
    return []
  }
}

function blockedWrite(request: Request) {
  const site = request.headers.get('sec-fetch-site')
  return site !== null && site !== 'same-origin' && site !== 'none'
}

export async function handleChat(request: Request): Promise<Response> {
  const url = new URL(request.url)
  if (request.method === 'GET') {
    const room = cleanRoom(url.searchParams.get('room') ?? '')
    if (!ROOM.test(room)) return Response.json({ error: 'Use a room code with 4 to 8 letters or numbers.' }, { status: 400 })
    return Response.json({ room, messages: await readMessages(room) })
  }
  if (request.method !== 'POST') return Response.json({ error: 'Use GET or POST.' }, { status: 405 })
  if (blockedWrite(request)) return Response.json({ error: 'This chat only accepts messages from the game.' }, { status: 403 })

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Send a room code, your name, and a message.' }, { status: 400 })
  }
  if (!body || typeof body !== 'object') return Response.json({ error: 'Send a room code, your name, and a message.' }, { status: 400 })
  const { room: rawRoom, name: rawName, text: rawText } = body as Record<string, unknown>
  const room = cleanRoom(typeof rawRoom === 'string' ? rawRoom : '')
  const name = cleanChatName(typeof rawName === 'string' ? rawName : '')
  const text = cleanChatText(typeof rawText === 'string' ? rawText : '')
  if (!ROOM.test(room)) return Response.json({ error: 'Use a room code with 4 to 8 letters or numbers.' }, { status: 400 })
  if (!name) return Response.json({ error: 'Your game name is missing.' }, { status: 400 })
  if (!text) return Response.json({ error: 'Type a message first.' }, { status: 400 })

  const messages = await readMessages(room)
  const message: ChatMessage = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, name, text, at: Date.now() }
  const next = [...messages, message].slice(-KEEP)
  await writeMessages(room, next)
  return Response.json({ room, messages: next })
}
