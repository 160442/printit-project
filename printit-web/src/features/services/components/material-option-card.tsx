import { cn } from '@/shared/lib/utils'

interface MaterialOptionCardProps {
  name: string
  value: string
  label: string
  description: string
  icon: { src: string; width: number; height: number }
  accessory?: string
  checked: boolean
  onSelect: () => void
}

/** Material choice (≈360×180, 1px #a49ea9 border, 4px radius). Selecting never changes the layout. */
export function MaterialOptionCard({
  name,
  value,
  label,
  description,
  icon,
  accessory,
  checked,
  onSelect,
}: MaterialOptionCardProps) {
  return (
    <label
      className={cn(
        'flex min-h-[180px] cursor-pointer flex-col justify-center gap-2 rounded-sm border bg-card p-6 text-start text-foreground transition-colors',
        'has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2',
        checked ? 'border-2 border-highlight p-[23px] ring-4 ring-primary/60' : 'border-[#a49ea9] dark:border-border hover:border-highlight',
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onSelect} className="sr-only" />
      <span dir="ltr" className="flex items-center gap-1 self-start" aria-hidden="true">
        <img src={icon.src} width={icon.width} height={icon.height} alt="" />
        {accessory && <img src={accessory} width={14} height={10} alt="" />}
      </span>
      <span className="text-[27px] leading-[1.45] font-bold">{label}</span>
      <span className="text-[19px] leading-[1.45] font-medium">{description}</span>
    </label>
  )
}
