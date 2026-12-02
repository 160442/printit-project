import { useId } from 'react'
import { cn } from '@/shared/lib/utils'
import type { ServiceOption } from '../constants/service-options'

interface ServiceOptionCardProps {
  option: ServiceOption
  /** Shared `name` of the radio group the card belongs to. */
  name: string
  selected: boolean
  onSelect: (type: ServiceOption['type']) => void
  className?: string
}

/**
 * One selectable request type (Figma 451:4028: 600×240, 1px border, 4px radius,
 * 24px padding). A visually hidden native radio gives keyboard support and
 * mutual exclusion; the selected state is a thick brand border + yellow ring.
 */
export function ServiceOptionCard({
  option,
  name,
  selected,
  onSelect,
  className,
}: ServiceOptionCardProps) {
  const { type, icon, title, description } = option
  const descriptionId = useId()

  return (
    <label
      data-request-type={type}
      data-selected={selected}
      className={cn(
        'flex h-60 cursor-pointer flex-col justify-center gap-2 rounded-sm border bg-white p-6 text-start transition-colors',
        selected
          ? 'border-2 border-brand p-[23px] ring-4 ring-primary/60'
          : 'border-[#a49ea9] hover:border-brand',
        'has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background',
        className,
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

      <img
        src={icon.src}
        width={icon.width}
        height={icon.height}
        alt=""
        aria-hidden="true"
      />

      <span className="block text-[27px] leading-[1.45] font-bold">{title}</span>
      <span id={descriptionId} className="block text-[19px] leading-[1.45] font-medium">
        {description}
      </span>
    </label>
  )
}
