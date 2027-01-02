import { handlePay } from '../server/pay.ts'

export function GET(request: Request) {
  return handlePay(request)
}

export function POST(request: Request) {
  return handlePay(request)
}
