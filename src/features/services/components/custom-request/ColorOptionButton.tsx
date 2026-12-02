import { cn } from '@/shared/lib/utils'

interface ColorOptionButtonProps {
  name: string
  value: string
  label: string
  swatch: string
  checked: boolean
  onSelect: () => void
}

/** One colour choice: label + round swatch. The selected one gets an extra 1px outline. */
export function ColorOptionButton({
  name,
  value,
  label,
  swatch,
  checked,
  onSelect,
}: ColorOptionButtonProps) {
  return (
    <label
      className={cn(
        'inline-flex min-h-12 cursor-pointer items-center gap-3 border-[0.8px] bg-white px-5 text-base/6 text-brand transition-colors',
        'has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2',
        checked
          ? 'border-brand outline outline-1 outline-brand'
          : 'border-brand/20 hover:bg-brand/5',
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
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="size-5 shrink-0 rounded-full border-[0.8px] border-brand/20"
        style={{ backgroundColor: swatch }}
      />
    </label>
  )
}
