import type { Progress } from '@/game/progress'

const TOKEN_KEY = 'piano-quest:account'

export interface AccountSession {
  token: string
  email: string
  access: 'free' | 'paid'
}

export function loadAccount(): AccountSession | null {
  try {
    const raw = localStorage.getItem(TOKEN_KEY)
    if (!raw) return null
    const value = JSON.parse(raw) as Partial<AccountSession>
    if (typeof value.token !== 'string' || typeof value.email !== 'string') return null
    if (value.access !== 'free' && value.access !== 'paid') return null
    return { token: value.token, email: value.email, access: value.access }
  } catch {
    return null
  }
}

export function saveAccount(account: AccountSession) {
  localStorage.setItem(TOKEN_KEY, JSON.stringify(account))
}

export async function saveRemoteProgress(progress: Progress) {
  const account = loadAccount()
  if (!account) return
  await fetch('/api/account/save', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${account.token}` },
    body: JSON.stringify({ progress }),
  })
}
