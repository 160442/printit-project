import { Minus, Plus } from 'lucide-react'

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 20,
}: {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}) {
  const button =
    'flex size-10 items-center justify-center text-foreground transition-colors hover:bg-[#3b1d55]/10 focus-visible:bg-[#ffcc09] focus-visible:outline-none disabled:opacity-40'

  return (
    <div
      className="inline-flex h-11 items-center overflow-hidden rounded-[8px] border border-border/10 bg-muted"
      role="group"
      aria-label="الكمية"
    >
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="زيادة الكمية"
        className={button}
      >
        <Plus className="size-3.5" />
      </button>
      <span className="min-w-9 text-center text-sm font-bold text-foreground" aria-live="polite">
        {new Intl.NumberFormat('en-US').format(value)}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="تقليل الكمية"
        className={button}
      >
        <Minus className="size-3.5" />
      </button>
    </div>
  )
}
