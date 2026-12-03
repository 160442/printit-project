import type { ReactNode } from 'react'

export function AuthCard({
  title,
  description,
  children,
  footer,
}: {
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <div className="mx-auto w-full max-w-md border border-border border-t-4 border-t-[#ffcc09] bg-card p-6 sm:p-8">
      <h1 className="text-2xl leading-tight font-extrabold text-foreground sm:text-3xl">{title}</h1>
      {description && <p className="mt-3 text-sm leading-loose text-muted-foreground">{description}</p>}
      <div className="mt-6">{children}</div>
      {footer && <div className="mt-6 border-t border-border pt-5 text-center text-sm">{footer}</div>}
    </div>
  )
}
