import { useEffect, useState } from 'react'
import { BuddyArt } from '@/components/art/Characters'
import { Button } from '@/components/ui/button'
import { BUDDIES, buddyColor } from '@/data/worlds'

const NOTE_KINDS = ['quarter', 'eighth', 'half', 'beam', 'piano'] as const

function NoteMark({ kind, color }: { kind: (typeof NOTE_KINDS)[number]; color: string }) {
  if (kind === 'piano') {
    return (
      <svg viewBox="0 0 48 40" className="universe-note size-full" aria-hidden="true">
        <rect x="4" y="8" width="40" height="26" rx="4" fill="#fff8ec" stroke="#4a2a3d" strokeWidth="3" />
        <path d="M10 8v18M18 8v18M26 8v18M34 8v18" stroke="#4a2a3d" strokeWidth="2" />
        <path d="M14 8v10M22 8v10M30 8v10" stroke="#4a2a3d" strokeWidth="4" />
        <circle cx="38" cy="28" r="3" fill={color} />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 40 52" className="universe-note size-full" aria-hidden="true">
      {kind === 'half' ? (
        <ellipse cx="16" cy="38" rx="9" ry="7" fill="#fff8ec" stroke="#4a2a3d" strokeWidth="3" />
      ) : (
        <ellipse cx="16" cy="38" rx="9" ry="7" fill={color} stroke="#4a2a3d" strokeWidth="3" />
      )}
      <path d="M24 38V10" stroke="#4a2a3d" strokeWidth="3" />
      {kind === 'eighth' && <path d="M24 10c8 2 10 8 8 14" fill="none" stroke="#4a2a3d" strokeWidth="3" />}
      {kind === 'beam' && (
        <>
          <path d="M34 34V12" stroke="#4a2a3d" strokeWidth="3" />
          <ellipse cx="26" cy="34" rx="8" ry="6" fill={color} stroke="#4a2a3d" strokeWidth="3" />
          <path d="M24 12h10" stroke="#4a2a3d" strokeWidth="4" />
        </>
      )}
    </svg>
  )
}

export function UniverseVideo({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setPhase(1), 700),
      window.setTimeout(() => setPhase(2), 3800),
      window.setTimeout(() => setPhase(3), 8600),
    ]
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [])

  const heading = phase < 2
    ? 'The buddies are ready'
    : phase < 3
      ? 'The buddies become notes'
      : 'You are going to the next universe: Rhythm Quest'

  return (
    <main className="universe relative isolate min-h-dvh overflow-hidden bg-[#1c2758] text-paper">
      <div className="universe-stars" aria-hidden="true" />
      <div className="universe-moon" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-5xl flex-col items-center px-3 py-4 text-center sm:py-6">
        <p className="font-heading text-base text-[#ffe9a3] sm:text-lg">{phase < 3 ? 'The festival is complete' : 'Next universe'}</p>
        <h1 className="mt-2 max-w-3xl font-heading text-2xl leading-tight sm:text-4xl">{heading}</h1>
        {phase >= 3 && <p className="stamp mt-2 font-heading text-3xl text-[#ffe9a3] sm:text-5xl">Rhythm Quest</p>}
        <div className="mt-4 grid w-full max-w-3xl grid-cols-9 gap-1.5 sm:gap-2">
          {BUDDIES.map((buddy, index) => (
            <div
              key={buddy.id}
              className="universe-buddy relative aspect-square"
              style={{
                animationDelay: `${(index % 9) * 0.04}s`,
                ['--turn' as string]: phase >= 2 ? `${index * 45}ms` : '0ms',
              }}
              data-phase={phase}
            >
              <BuddyArt id={buddy.id} className="universe-face size-full" />
              <span className="universe-glyph absolute inset-[8%]">
                <NoteMark kind={NOTE_KINDS[index % NOTE_KINDS.length]} color={buddyColor(buddy)} />
              </span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap justify-center gap-3 pt-4">
          {phase >= 3 && <Button size="lg" onClick={onDone}>Continue</Button>}
          <Button size="lg" variant="secondary" onClick={onDone}>Skip</Button>
        </div>
      </div>
    </main>
  )
}
