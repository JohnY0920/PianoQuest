import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { defineConfig, type Plugin } from 'vitest/config'
import { handleChat } from './server/chat.ts'
import { handleAccount } from './server/account.ts'
import { handlePay } from './server/pay.ts'

async function readBody(request: IncomingMessage) {
  const chunks: Buffer[] = []
  for await (const chunk of request) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
  return Buffer.concat(chunks)
}

function chatApi(): Plugin {
  const serve = async (request: IncomingMessage, response: ServerResponse) => {
    const host = request.headers.host ?? '127.0.0.1'
    const url = `http://${host}${request.url ?? '/api/chat'}`
    const method = request.method ?? 'GET'
    const headers = new Headers()
    for (const [key, value] of Object.entries(request.headers)) {
      if (typeof value === 'string') headers.set(key, value)
    }
    const body = method === 'GET' || method === 'HEAD' ? undefined : await readBody(request)
    const result = await handleChat(new Request(url, { method, headers, body }))
    response.statusCode = result.status
    result.headers.forEach((value, key) => response.setHeader(key, value))
    response.end(Buffer.from(await result.arrayBuffer()))
  }
  return {
    name: 'chat-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', (request, response) => { void serve(request, response) })
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/chat', (request, response) => { void serve(request, response) })
    },
  }
}

function accountApi(): Plugin {
  const serve = async (request: IncomingMessage, response: ServerResponse) => {
    const host = request.headers.host ?? '127.0.0.1'
    const path = request.url ?? '/'
    const url = `http://${host}${path.startsWith('/api/account') ? path : `/api/account${path === '/' ? '' : path}`}`
    const method = request.method ?? 'GET'
    const headers = new Headers()
    for (const [key, value] of Object.entries(request.headers)) {
      if (typeof value === 'string') headers.set(key, value)
    }
    const body = method === 'GET' || method === 'HEAD' ? undefined : await readBody(request)
    const result = await handleAccount(new Request(url, { method, headers, body }))
    response.statusCode = result.status
    result.headers.forEach((value, key) => response.setHeader(key, value))
    response.end(Buffer.from(await result.arrayBuffer()))
  }
  return {
    name: 'account-api',
    configureServer(server) {
      server.middlewares.use('/api/account', (request, response) => { void serve(request, response) })
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/account', (request, response) => { void serve(request, response) })
    },
  }
}

function payApi(): Plugin {
  const serve = async (request: IncomingMessage, response: ServerResponse) => {
    const host = request.headers.host ?? '127.0.0.1'
    const path = request.url ?? '/'
    const url = `http://${host}${path.startsWith('/api/pay') ? path : `/api/pay${path === '/' ? '' : path}`}`
    const method = request.method ?? 'GET'
    const headers = new Headers()
    for (const [key, value] of Object.entries(request.headers)) {
      if (typeof value === 'string') headers.set(key, value)
    }
    const body = method === 'GET' || method === 'HEAD' ? undefined : await readBody(request)
    const result = await handlePay(new Request(url, { method, headers, body }))
    response.statusCode = result.status
    result.headers.forEach((value, key) => response.setHeader(key, value))
    response.end(Buffer.from(await result.arrayBuffer()))
  }
  return {
    name: 'pay-api',
    configureServer(server) {
      server.middlewares.use('/api/pay', (request, response) => { void serve(request, response) })
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/pay', (request, response) => { void serve(request, response) })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), chatApi(), payApi(), accountApi()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { host: '127.0.0.1', port: 47318, strictPort: true },
  test: { include: ['src/**/*.test.ts', 'server/**/*.test.ts'] },
})
