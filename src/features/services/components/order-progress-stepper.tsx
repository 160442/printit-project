import { ORDER_FLOW_COPY, ORDER_PROGRESS_LABELS } from '../constants/order-steps'
import { cn } from '@/shared/lib/utils'

/** Five steps with a 4px bar each; reached steps are purple, the current one is bold. */
export function OrderProgressStepper({ currentStep }: { currentStep: number }) {
  return (
    <nav aria-label={ORDER_FLOW_COPY.progressLabel}>
      <ol className="grid grid-cols-5 gap-3 sm:gap-6">
        {ORDER_PROGRESS_LABELS.map((label, index) => {
          const step = index + 1
          const current = step === currentStep
          return (
            <li
              key={label}
              aria-current={current ? 'step' : undefined}
              className={cn(
                'border-t-4 pt-3 text-xs sm:text-base',
                step <= currentStep ? 'border-highlight' : 'border-[#a49ea9] dark:border-border',
                current ? 'text-foreground' : step < currentStep ? 'text-foreground' : 'text-[#6f5d7f] dark:text-muted-foreground',
              )}
            >
              <span className={cn('block text-sm', current && 'font-bold')}>{step}</span>
              <span className={cn('mt-1 block font-medium', current && 'font-bold')}>
                {label}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
