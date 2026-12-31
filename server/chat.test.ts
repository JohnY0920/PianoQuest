import { describe, expect, it } from 'vitest'
import { cleanChatText, cleanRoom, handleChat } from './chat.ts'

describe('game chat', () => {
  it('cleans room codes and messages', () => {
    expect(cleanRoom(' ab-12 ')).toBe('AB12')
    expect(cleanChatText('  hello   there  ')).toBe('hello there')
  })

  it('keeps a room after a message is sent', async () => {
    const room = `T${Date.now().toString(36).slice(-5)}`.toUpperCase()
    const posted = await handleChat(new Request('http://127.0.0.1/api/chat', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
      body: JSON.stringify({ room, name: 'Mina', text: 'Hi band' }),
    }))
    expect(posted.status).toBe(200)
    const loaded = await handleChat(new Request(`http://127.0.0.1/api/chat?room=${room}`))
    const body = await loaded.json() as { messages: { name: string; text: string }[] }
    expect(body.messages).toEqual([expect.objectContaining({ name: 'Mina', text: 'Hi band' })])
  })

  it('refuses a cross-site message', async () => {
    const response = await handleChat(new Request('http://127.0.0.1/api/chat', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'cross-site' },
      body: JSON.stringify({ room: 'BAND', name: 'Mina', text: 'Hi' }),
    }))
    expect(response.status).toBe(403)
  })
})
