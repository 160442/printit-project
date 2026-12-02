import { MaterialCubeIcon } from '@/shared/components/icons/MaterialCubeIcon'
import { cn } from '@/shared/lib/utils'

interface MaterialOptionCardProps {
  name: string
  value: string
  label: string
  description: string
  checked: boolean
  onSelect: () => void
}

/**
 * One material choice. A visually hidden radio carries the semantics and the
 * keyboard behaviour; the label is the card. Selecting only swaps colours, so
 * the card never changes size or position.
 */
export function MaterialOptionCard({
  name,
  value,
  label,
  description,
  checked,
  onSelect,
}: MaterialOptionCardProps) {
  return (
    <label
      className={cn(
        'flex min-h-[141.6px] cursor-pointer flex-col justify-center border-[0.8px] p-5 text-start transition-colors',
        'has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2',
        checked
          ? 'border-white bg-brand text-white'
          : 'border-brand/25 bg-white text-brand hover:bg-brand/5',
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />
      <MaterialCubeIcon className="size-5" />
      <span className="mt-3 text-xl/7 font-bold">{label}</span>
      <span className="mt-1 text-sm/7">{description}</span>
    </label>
  )
}
