import { Check } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import { REQUEST_STEPS, type RequestStepId } from '../../constants/request-steps'
import { useServicesTranslation } from '../../hooks/use-services-translation'

interface RequestStepsSidebarProps {
  current: RequestStepId
  /** Only completed stages are reachable from the sidebar. */
  onNavigate: (step: RequestStepId) => void
}

const itemClass =
  'flex w-full items-center justify-between gap-3 rounded-2xl px-5 py-4 text-start text-sm font-semibold transition-colors'

/** Side panel listing the four request stages and the current one. */
export function RequestStepsSidebar({ current, onNavigate }: RequestStepsSidebarProps) {
  const { t } = useServicesTranslation()
  const currentIndex = REQUEST_STEPS.indexOf(current)

  return (
    <nav aria-label={t.wizard.stepsAria}>
      <ol className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-3">
        {REQUEST_STEPS.map((step, index) => {
          const label = t.wizard.steps[step]
          const isCurrent = index === currentIndex
          const isDone = index < currentIndex
          const number = isDone ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <span aria-hidden="true">{index + 1}</span>
          )

          return (
            <li key={step}>
              {isDone ? (
                <button
                  type="button"
                  onClick={() => onNavigate(step)}
                  className={cn(
                    itemClass,
                    'cursor-pointer bg-muted text-foreground outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring',
                  )}
                >
                  <span>{label}</span>
                  <span className="font-bold text-highlight">{number}</span>
                </button>
              ) : (
                <div
                  aria-current={isCurrent ? 'step' : undefined}
                  className={cn(
                    itemClass,
                    isCurrent
                      ? 'bg-brand text-brand-foreground'
                      : 'bg-muted text-muted-foreground',
                  )}
                >
                  <span>{label}</span>
                  <span className={cn('font-bold', isCurrent ? 'text-primary' : 'text-highlight')}>
                    {number}
                  </span>
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
