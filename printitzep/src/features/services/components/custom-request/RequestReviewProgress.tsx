import { cn } from '@/shared/lib/utils'
import {
  REQUEST_REVIEW_COPY as COPY,
  REVIEW_PROGRESS_STEPS,
} from '../../constants/request-review'

/** Horizontal five-step indicator of the request flow (steps up to the current one are active). */
export function RequestReviewProgress({ currentStep }: { currentStep: number }) {
  return (
    <nav aria-label={COPY.progressLabel}>
      <ol className="grid grid-cols-5 gap-2 sm:gap-3">
        {REVIEW_PROGRESS_STEPS.map((label, index) => {
          const step = index + 1
          return (
            <li
              key={label}
              aria-current={step === currentStep ? 'step' : undefined}
              className={cn(
                'space-y-2 border-t-4 pt-3 text-xs sm:text-sm',
                step <= currentStep
                  ? 'border-brand font-bold'
                  : 'border-brand/15 font-normal',
              )}
            >
              <span className="block">{step}</span>
              <span className="block">{label}</span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
