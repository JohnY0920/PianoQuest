import { handleChat } from '../server/chat.ts'

export function GET(request: Request) {
  return handleChat(request)
}

export function POST(request: Request) {
  return handleChat(request)
}
