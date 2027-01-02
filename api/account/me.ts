import { handleAccount } from '../../server/account.ts'

export function GET(request: Request) {
  return handleAccount(request)
}
