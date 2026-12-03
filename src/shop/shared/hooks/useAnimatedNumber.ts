import { useEffect, useRef, useState } from 'react'

/** Tweens a number towards `target` (ease-out). Used for totals so a change is noticed, not just swapped. */
export function useAnimatedNumber(target: number, duration = 450): number {
  const [value, setValue] = useState(target)
  const current = useRef(target)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const from = current.current
    const length = reduced ? 0 : duration
    const start = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const progress = length === 0 ? 1 : Math.min(1, (now - start) / length)
      const eased = 1 - Math.pow(1 - progress, 3)
      current.current = from + (target - from) * eased
      setValue(current.current)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return Math.round(value)
}
