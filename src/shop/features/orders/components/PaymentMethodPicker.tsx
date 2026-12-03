import { cn } from '@/shop/shared/lib/utils'
import type { PaymentMethod } from '../hooks/useCheckout'

const METHODS: Array<{ value: PaymentMethod; label: string }> = [
  { value: 'card', label: 'بطاقة بنكية' },
  { value: 'transfer', label: 'تحويل بنكي' },
  { value: 'cod', label: 'عند الاستلام' },
]

interface PaymentMethodPickerProps {
  value: PaymentMethod
  onChange: (value: PaymentMethod) => void
}

/** Three plain text choices separated by thin dividers; the picked one is bold and marked "محددة". */
export function PaymentMethodPicker({ value, onChange }: PaymentMethodPickerProps) {
  return (
    <div role="radiogroup" aria-label="طريقة الدفع" className="flex flex-wrap items-center gap-y-2 text-xs">
      {METHODS.map((method, index) => {
        const active = value === method.value
        return (
          <div key={method.value} className="flex items-center">
            {index > 0 && <span className="mx-3 h-3.5 w-px bg-[#c5cce0]" aria-hidden />}
            <button
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(method.value)}
              className={cn(
                'rounded-[4px] px-1 py-1 font-bold transition-colors focus-visible:ring-3 focus-visible:ring-[#ffcc09]/60 focus-visible:outline-none',
                active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {method.label}
              {active && ' · محددة'}
            </button>
          </div>
        )
      })}
    </div>
  )
}
