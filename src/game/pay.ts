const PAY_KEY = 'piano-quest:paid'

export interface PaidPass {
  sessionId: string
  receipt: string
}

export function loadPaidPass(): PaidPass | null {
  try {
    const raw = localStorage.getItem(PAY_KEY)
    if (!raw) return null
    const value = JSON.parse(raw) as Partial<PaidPass>
    if (typeof value.sessionId !== 'string' || typeof value.receipt !== 'string') return null
    return { sessionId: value.sessionId, receipt: value.receipt }
  } catch {
    return null
  }
}

export function savePaidPass(pass: PaidPass) {
  localStorage.setItem(PAY_KEY, JSON.stringify(pass))
}

export function alreadyPlaying() {
  return localStorage.getItem('piano-quest:v1') !== null
}
