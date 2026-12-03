import { cn } from '@/shop/shared/lib/utils'

export function Spinner({ className, label = 'جاري التحميل' }: { className?: string; label?: string }) {
  return (
    <span role="status" aria-label={label} className={cn('inline-flex items-center gap-2', className)}>
      <svg className="size-5 animate-spin text-foreground" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
        <path className="opacity-90" fill="currentColor" d="M12 2a10 10 0 0 1 10 10h-3a7 7 0 0 0-7-7V2Z" />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  )
}

export function PageSpinner() {
  return (
    <div className="flex min-h-60 items-center justify-center">
      <Spinner label="جاري تحميل المحتوى" />
    </div>
  )
}
