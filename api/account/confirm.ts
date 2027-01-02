import { handleAccount } from '../../server/account.ts'

export function POST(request: Request) {
  return handleAccount(request)
}
