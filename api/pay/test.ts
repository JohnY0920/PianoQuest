import { handlePay } from '../../server/pay.ts'

export function POST(request: Request) {
  return handlePay(request)
}
