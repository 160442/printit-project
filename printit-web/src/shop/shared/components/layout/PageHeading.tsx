import type { ReactNode } from 'react'
import { cn } from '@/shop/shared/lib/utils'

/**
 * Page opener used everywhere: a small grey line, then the big purple headline that ends
 * with a full stop. Titles should be written as a short sentence, e.g. "سلّتك."
 */
export function PageHeading({
  eyebrow,
  title,
  description,
  actions,
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  actions?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="max-w-2xl">
        {eyebrow && <p className="text-xs text-muted-foreground">{eyebrow}</p>}
        <h1 className="mt-3 text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">{title}</h1>
        {description && <p className="mt-5 text-sm leading-loose text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
    </div>
  )
}
