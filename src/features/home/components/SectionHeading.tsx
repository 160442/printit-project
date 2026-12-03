import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  /** Optional action shown on the opposite side (e.g. a "see all" link). */
  action?: ReactNode
  className?: string
}

export function SectionHeading({ title, subtitle, action, className }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-wrap items-end justify-between gap-x-6 gap-y-3', className)}>
      <div className="space-y-2">
        <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
