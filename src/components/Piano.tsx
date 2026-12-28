import { cn } from 'cn'
import { memo, useEffect, useRef, useState } from 'react'
import type { KeyLayout, PianoKey } from '@/game/keyboard'

interface PianoProps {
  layout: KeyLayout
  onPress: (midi: number) => void
  /** Key to light up because its note is about to land. */
  nextMidi?: number
  disabled?: boolean
  className?: string
}

export const Piano = memo(function Piano({ layout, onPress, nextMidi, disabled = false, className }: PianoProps) {
  const [held, setHeld] = useState<ReadonlySet<number>>(new Set())
  const latestPress = useRef(onPress)
  useEffect(() => {
    latestPress.current = onPress
  }, [onPress])

  useEffect(() => {
    if (disabled) return
    const find = (event: KeyboardEvent) => layout.all.find((key) => key.code === event.code)
    const down = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
      const key = find(event)
      if (!key) return
      event.preventDefault()
      latestPress.current(key.midi)
      setHeld((keys) => new Set(keys).add(key.midi))
    }
    const up = (event: KeyboardEvent) => {
      const key = find(event)
      if (key) setHeld((keys) => new Set([...keys].filter((midi) => midi !== key.midi)))
    }
    const release = () => setHeld(new Set())
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', release)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', release)
      release()
    }
  }, [layout, disabled])

  const keyProps = (key: PianoKey) => ({
    type: 'button' as const,
    disabled,
    'data-midi': key.midi,
    'data-held': held.has(key.midi) || undefined,
    'data-next': nextMidi === key.midi || undefined,
    'aria-label': `${key.name} key`,
    onPointerDown: (event: React.PointerEvent<HTMLButtonElement>) => {
      if (event.button !== 0) return
      // Touch would otherwise lock every later event of this finger to the first key it hit.
      event.currentTarget.releasePointerCapture?.(event.pointerId)
      onPress(key.midi)
    },
    // Pointer presses already played; a click with no pointer comes from Enter, Space or assistive tech.
    onClick: (event: React.MouseEvent) => {
      if (event.detail === 0) onPress(key.midi)
    },
    onContextMenu: (event: React.MouseEvent) => event.preventDefault(),
  })

  return (
    <div className={cn('relative flex touch-none select-none', className)} role="group" aria-label="Piano">
      {layout.whites.map((key) => (
        <button
          key={key.midi}
          {...keyProps(key)}
          className="group relative flex-1 touch-none rounded-b-xl border-[3px] border-ink bg-linear-to-b from-[#fff3e4] to-white shadow-[inset_0_-10px_0_#f3dccb] outline-none not-first:-ml-[3px] focus-visible:z-10 focus-visible:ring-4 focus-visible:ring-ring active:from-blossom active:to-blossom active:shadow-[inset_0_-3px_0_#f3a9bd] data-held:from-blossom data-held:to-blossom data-held:shadow-[inset_0_-3px_0_#f3a9bd] data-next:from-[#fff0b8] data-next:to-[#ffe08a]"
        >
          <KeyLabel cap={key.cap} name={key.name} className="bottom-4 text-ink" />
        </button>
      ))}
      {layout.blacks.map((key) => (
        <button
          key={key.midi}
          {...keyProps(key)}
          style={{ left: `${key.center}%`, width: `${62 / layout.whites.length}%` }}
          className="absolute top-0 z-10 h-[58%] -translate-x-1/2 touch-none rounded-b-lg border-[3px] border-ink bg-[#5c3a4e] shadow-[inset_0_-9px_0_#3b2030] outline-none focus-visible:ring-4 focus-visible:ring-ring active:bg-[#b0567a] active:shadow-[inset_0_-3px_0_#8d3f60] data-held:bg-[#b0567a] data-held:shadow-[inset_0_-3px_0_#8d3f60] data-next:bg-[#a86f00] data-next:shadow-[inset_0_-9px_0_#7d5200]"
        >
          <KeyLabel cap={key.cap} name={key.name} className="bottom-3 text-white" />
        </button>
      ))}
    </div>
  )
})

/** The computer key where there is a real keyboard, the note's letter on touch screens. */
function KeyLabel({ cap, name, className }: { cap?: string; name: string; className: string }) {
  return (
    <span className={cn('pointer-events-none absolute inset-x-0 text-center font-heading text-sm sm:text-lg', className)}>
      <span className="hidden pointer-fine:inline">{cap}</span>
      <span className="pointer-fine:hidden">{name.length === 2 ? name[0] : ''}</span>
    </span>
  )
}
