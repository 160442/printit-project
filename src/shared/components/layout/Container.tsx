import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/utils'

/** Centers page content and applies the site-wide horizontal padding. */
export function Container({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6', className)}
      {...props}
    />
  )
}
