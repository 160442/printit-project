import { cn } from '@/shared/lib/utils'

interface ColorOptionButtonProps {
  name: string
  value: string
  label: string
  /** URL of the Figma swatch (30×30 circle). */
  swatch: string
  checked: boolean
  onSelect: () => void
}

/** Colour choice (Figma 535:1762): 160×50 bordered button, label then swatch. Selected = thick purple border. */
export function ColorOptionButton({ name, value, label, swatch, checked, onSelect }: ColorOptionButtonProps) {
  return (
    <label
      className={cn(
        'flex h-[50px] w-full max-w-40 cursor-pointer items-center justify-center gap-3 rounded-sm border bg-card text-base font-bold text-foreground transition-colors sm:w-40',
        'has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2',
        checked ? 'border-2 border-highlight ring-4 ring-primary/60' : 'border-[#a49ea9] dark:border-border hover:border-highlight',
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onSelect} className="sr-only" />
      <span>{label}</span>
      <img src={swatch} width={30} height={30} alt="" aria-hidden="true" className="size-[30px]" />
    </label>
  )
}
