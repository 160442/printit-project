import type { CSSProperties } from 'react'
import { cn } from '@/shop/shared/lib/utils'
import type { TrackingStep } from '@/shop/shared/types'

/** Stage boxes: finished ones are plain, the current stage is solid yellow, the rest are grey. */
export function TrackingTimeline({ steps }: { steps: TrackingStep[] }) {
  const currentIndex = steps.findIndex((step) => !step.done)

  return (
    <ol className="space-y-3">
      {steps.map((step, index) => {
        const state = step.done ? 'done' : index === currentIndex ? 'current' : 'upcoming'
        const label = state === 'done' ? 'تم' : state === 'current' ? 'الآن' : 'قادم'

        return (
          <li
            key={step.id}
            aria-current={state === 'current' ? 'step' : undefined}
            style={{ '--i': index } as CSSProperties}
            className={cn(
              'animate-line-in rounded-[8px] px-5 py-5',
              state === 'current' && 'bg-[#ffcc09]',
              state === 'upcoming' && 'bg-muted',
              state === 'done' && 'border border-border bg-card',
            )}
          >
            <p className="text-sm font-bold text-foreground">
              {label} · {step.title}
            </p>
            {step.description && (
              <p className={cn('mt-2 text-xs leading-relaxed', state === 'current' ? 'text-foreground' : 'text-muted-foreground')}>
                {step.description}
              </p>
            )}
          </li>
        )
      })}
    </ol>
  )
}
