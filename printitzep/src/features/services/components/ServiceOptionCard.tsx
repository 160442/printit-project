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
 * One selectable request type. A native radio input (visually hidden) gives
 * keyboard support and mutual exclusion; visual highlight changes on hover
 * rather than selection, keeping size and layout fixed.
 */
export function ServiceOptionCard({
  option,
  name,
  selected,
  onSelect,
  className,
}: ServiceOptionCardProps) {
  const { type, icon: Icon, title, description } = option
  const descriptionId = useId()

  return (
    <label
      data-request-type={type}
      data-selected={selected}
      className={cn(
        'flex h-48 cursor-pointer flex-col justify-between border border-border bg-card p-5 text-start transition-colors',
        'hover:border-brand hover:bg-primary/20 hover:ring-1 hover:ring-brand',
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

      <Icon className="size-5" aria-hidden="true" />

      <span className="block space-y-1">
        <span className="block text-xl font-bold">{title}</span>
        <span id={descriptionId} className="block text-sm">
          {description}
        </span>
      </span>
    </label>
  )
}