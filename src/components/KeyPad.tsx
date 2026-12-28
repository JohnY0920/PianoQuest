import { cn } from 'cn'
import { memo, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { LANES, type Lane } from '@/game/chart'

interface KeyPadProps {
  onPress: (lane: Lane) => void
  onRelease?: (lane: Lane) => void
  disabled?: boolean
  className?: string
}

/** Four piano keys, played with A, S, W and D or by touch. */
export const KeyPad = memo(function KeyPad({ onPress, onRelease, disabled = false, className }: KeyPadProps) {
  const [held, setHeld] = useState<ReadonlySet<Lane>>(new Set())
  const down = useRef(new Set<Lane>())
  const handlers = useRef({ onPress, onRelease })
  useEffect(() => {
    handlers.current = { onPress, onRelease }
  }, [onPress, onRelease])

  const press = (lane: Lane) => {
    if (down.current.has(lane)) return
    down.current.add(lane)
    setHeld(new Set(down.current))
    handlers.current.onPress(lane)
  }
  const release = (lane: Lane) => {
    if (!down.current.delete(lane)) return
    setHeld(new Set(down.current))
    handlers.current.onRelease?.(lane)
  }
  const actions = useRef({ press, release })

  useEffect(() => {
    if (disabled) return
    const keys = down.current
    const laneOf = (event: KeyboardEvent) => LANES.findIndex((lane) => lane.code === event.code) as Lane | -1
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
      const lane = laneOf(event)
      if (lane < 0) return
      event.preventDefault()
      actions.current.press(lane as Lane)
    }
    const onKeyUp = (event: KeyboardEvent) => {
      const lane = laneOf(event)
      if (lane >= 0) actions.current.release(lane as Lane)
    }
    const onBlur = () => [...keys].forEach((lane) => actions.current.release(lane))
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
      // Pausing drops the keys without a release, so a hold in progress survives the break.
      keys.clear()
      setHeld(new Set())
    }
  }, [disabled])

  return (
    <div className={cn('relative flex touch-none select-none', className)} role="group" aria-label="Piano keys">
      {LANES.map(({ key, color }, index) => {
        const lane = index as Lane
        return (
          <button
            key={key}
            type="button"
            disabled={disabled}
            aria-label={`${key} key`}
            data-lane={lane}
            data-held={held.has(lane) || undefined}
            onPointerDown={(event: PointerEvent<HTMLButtonElement>) => {
              if (event.button !== 0) return
              event.currentTarget.setPointerCapture(event.pointerId)
              press(lane)
            }}
            onLostPointerCapture={() => release(lane)}
            // A click with no pointer behind it comes from Enter, Space or assistive tech.
            onClick={(event: MouseEvent) => {
              if (event.detail === 0) onPress(lane)
            }}
            onContextMenu={(event: MouseEvent) => event.preventDefault()}
            className="group relative flex-1 touch-none rounded-b-2xl border-[3px] border-ink bg-linear-to-b from-[#fff3e4] to-white shadow-[inset_0_-12px_0_#f3dccb] outline-none not-first:-ml-[3px] focus-visible:z-10 focus-visible:ring-4 focus-visible:ring-ring data-held:from-blossom data-held:to-blossom data-held:shadow-[inset_0_-3px_0_#f3a9bd]"
          >
            <span
              className="pointer-events-none absolute inset-x-0 bottom-5 mx-auto grid size-11 place-items-center rounded-full border-[3px] border-ink font-heading text-2xl text-ink group-data-held:translate-y-1.5 short:bottom-4 short:size-9 short:text-xl"
              style={{ backgroundColor: color }}
            >
              {key}
            </span>
          </button>
        )
      })}
      {[25, 50, 75].map((left) => (
        <span
          key={left}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 z-10 h-[38%] w-[9%] -translate-x-1/2 rounded-b-lg border-[3px] border-ink bg-[#5c3a4e] shadow-[inset_0_-8px_0_#3b2030]"
          style={{ left: `${left}%` }}
        />
      ))}
    </div>
  )
})
