import { Check } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import {
  REQUEST_PROGRESS_STEPS,
  REQUEST_SPECIFICATIONS_COPY as COPY,
} from '../../constants/request-specifications'

interface RequestProgressStepperProps {
  /** 1-based step shown as current (Usage & Material is 3). */
  currentStep: number
  className?: string
}

/** Vertical stepper of the custom-request flow (Figma screen 04, right column). */
export function RequestProgressStepper({
  currentStep,
  className,
}: RequestProgressStepperProps) {
  return (
    <nav aria-label={COPY.progressLabel} className={className}>
      <ol className="flex flex-col gap-3">
        {REQUEST_PROGRESS_STEPS.map((label, index) => {
          const step = index + 1
          const state =
            step < currentStep
              ? 'completed'
              : step === currentStep
                ? 'current'
                : 'upcoming'

          return (
            <li
              key={label}
              aria-current={state === 'current' ? 'step' : undefined}
              className={cn(
                'flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm',
                state === 'current'
                  ? 'bg-brand font-bold text-brand-foreground'
                  : 'bg-muted/60 text-muted-foreground',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'flex size-6 shrink-0 items-center justify-center text-sm font-bold',
                  state === 'current' && 'text-primary',
                  state === 'completed' && 'text-highlight',
                )}
              >
                {state === 'completed' ? <Check className="size-5" /> : step}
              </span>
              <span>{label}</span>
              {state === 'completed' && <span className="sr-only">(مكتملة)</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
