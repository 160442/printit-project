import { cn } from '@/shared/lib/utils'
import {
  REQUEST_REVIEW_COPY as COPY,
  REVIEW_PROGRESS_STEPS,
} from '../constants/request-review'

/**
 * Five-step progress of Figma 451:4028: every step has its own 4px bar; only
 * the current step is dark purple and bold, the rest are muted gray-purple.
 */
export function RequestTypeStepper({ currentStep }: { currentStep: number }) {
  return (
    <nav aria-label={COPY.progressLabel}>
      <ol className="grid grid-cols-5 gap-3 sm:gap-6">
        {REVIEW_PROGRESS_STEPS.map((label, index) => {
          const step = index + 1
          const current = step === currentStep
          return (
            <li
              key={label}
              aria-current={current ? 'step' : undefined}
              className={cn(
                'border-t-4 pt-3 text-xs sm:text-base',
                current
                  ? 'border-brand text-brand'
                  : 'border-[#a49ea9] text-[#6f5d7f]',
              )}
            >
              <span className={cn('block text-sm', current && 'font-bold')}>{step}</span>
              <span className="mt-1 block font-medium">{label}</span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
