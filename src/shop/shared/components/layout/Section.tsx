import type { ReactNode } from 'react'
import { cn } from '@/shop/shared/lib/utils'

export function Section({
  id,
  eyebrow,
  title,
  description,
  action,
  children,
  className,
}: {
  id?: string
  eyebrow?: string
  title?: string
  description?: string
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn('scroll-mt-28 py-12 sm:py-16', className)}>
      {(title || action) && (
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            {eyebrow && <p className="text-xs text-muted-foreground">{eyebrow}</p>}
            {title && <h2 className="mt-2 text-2xl font-extrabold leading-tight text-foreground sm:text-3xl">{title}</h2>}
            {description && <p className="mt-3 text-sm leading-loose text-muted-foreground">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
