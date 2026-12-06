import { Check } from 'lucide-react'
import { cn } from '@/shop/shared/lib/utils'
import { swatchColor } from '@/features/products/config/colors'

/** Square colour swatches (radio group): the chosen one gets a purple frame and a tick. */
export function ColorSwatches({
  value,
  options,
  onChange,
}: {
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <div role="radiogroup" aria-label="اللون" className="flex flex-wrap gap-2.5">
      {options.map((option) => {
        const active = option === value
        const light = ['أبيض', 'عاجي', 'أصفر'].includes(option)
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={option}
            title={option}
            onClick={() => onChange(option)}
            className={cn(
              'relative flex size-10 items-center justify-center border-2 p-0.5 transition-all duration-200 focus-visible:ring-3 focus-visible:ring-primary/60 focus-visible:outline-none',
              active ? 'scale-105 border-border' : 'border-transparent hover:border-border/70/50',
            )}
          >
            <span className="flex size-full items-center justify-center border border-border/15" style={{ background: swatchColor(option) }}>
              {active && (
                <Check
                  key={option}
                  className={cn('animate-check size-4', light ? 'text-foreground' : 'text-white')}
                  strokeWidth={3}
                />
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}
