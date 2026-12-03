import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Button } from './button'

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionTo,
}: {
  icon: ReactNode
  title: string
  description?: string
  actionLabel?: string
  actionTo?: string
}) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-border bg-muted px-6 py-14 text-center">
      <div className="mb-4 flex size-14 items-center justify-center bg-[#ffcc09] text-[#3b1d55]">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {actionLabel && actionTo && (
        <Button render={<Link to={actionTo} />} className="mt-5">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
