import { useId } from 'react'
import { cn } from '@/shared/lib/utils'
import type { OrderTypeOption } from '../constants/order-type-options'

interface OrderTypeCardProps {
  option: OrderTypeOption
  name: string
  selected: boolean
  onSelect: (type: OrderTypeOption['type']) => void
}

/** Selectable order type (600×240, 1px #a49ea9 border, 15px radius, 24px padding). */
export function OrderTypeCard({ option, name, selected, onSelect }: OrderTypeCardProps) {
  const { type, icon, title, description } = option
  const descriptionId = useId()

  return (
    <label
      data-selected={selected}
      className={cn(
        'flex min-h-60 cursor-pointer flex-col justify-center gap-2 rounded-[15px] border bg-card p-6 text-start transition-colors',
        selected
          ? 'border-2 border-highlight p-[23px] ring-4 ring-primary/60'
          : 'border-[#a49ea9] dark:border-border hover:border-highlight',
        'has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2',
      )}
    >
      <input
        type="radio"
        name={name}
        value={type}
        checked={selected}
        onChange={() => onSelect(type)}
        aria-describedby={descriptionId}
        className="sr-only"
      />
      <img src={icon.src} width={icon.width} height={icon.height} alt="" aria-hidden="true" />
      <span className="block text-[27px] leading-[1.45] font-bold text-foreground">{title}</span>
      <span id={descriptionId} className="block text-[19px] leading-[1.45] font-medium text-foreground">
        {description}
      </span>
    </label>
  )
}
