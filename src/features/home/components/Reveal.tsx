import type { ComponentProps, CSSProperties } from 'react'
import { cn } from '@/shared/lib/utils'
import { useReveal } from '../hooks/useReveal'

interface RevealProps extends ComponentProps<'div'> {
  /** Stagger in milliseconds, so siblings float in one after another. */
  delay?: number
}

/**
 * Floats its content up when it scrolls into view, overshoots slightly, then
 * settles (see `.reveal` in globals.css). Disabled for reduced-motion users.
 */
export function Reveal({ delay = 0, className, style, children, ...props }: RevealProps) {
  const { ref, revealed } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      data-revealed={revealed}
      className={cn('reveal', className)}
      style={{ '--reveal-delay': `${delay}ms`, ...style } as CSSProperties}
      {...props}
    >
      {children}
    </div>
  )
}
