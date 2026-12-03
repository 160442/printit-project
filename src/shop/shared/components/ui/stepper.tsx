import { Check } from 'lucide-react'
import { cn } from '@/shop/shared/lib/utils'

export function Stepper({
  steps,
  current,
  onStepClick,
}: {
  steps: string[]
  current: number
  onStepClick?: (index: number) => void
}) {
  return (
    <ol className="flex w-full items-center gap-1 overflow-x-auto pb-2">
      {steps.map((step, index) => {
        const done = index < current
        const active = index === current
        return (
          <li key={step} className="flex min-w-0 flex-1 items-center gap-1">
            <button
              type="button"
              onClick={() => onStepClick?.(index)}
              disabled={!onStepClick || index > current}
              className="flex min-w-0 flex-1 items-center gap-2 text-start disabled:cursor-default"
            >
              <span
                className={cn(
                  'flex size-7 shrink-0 items-center justify-center border text-xs font-bold',
                  done && 'border-[#ffcc09] bg-[#ffcc09] text-[#3b1d55]',
                  active && 'border-[#ffcc09] bg-card text-foreground ring-2 ring-[#ffcc09]/20',
                  !done && !active && 'border-border bg-card text-muted-foreground',
                )}
              >
                {done ? <Check className="size-3.5" /> : index + 1}
              </span>
              <span className={cn('hidden truncate text-xs sm:block', active ? 'font-semibold text-foreground' : 'text-muted-foreground')}>
                {step}
              </span>
            </button>
            {index < steps.length - 1 && (
              <span className={cn('h-px w-4 shrink-0', done ? 'bg-[#ffcc09]' : 'bg-[#dcd3ea]')} />
            )}
          </li>
        )
      })}
    </ol>
  )
}
