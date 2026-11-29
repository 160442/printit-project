import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/utils'
import { fieldClassName } from './fieldStyles'

/** Native <select>: accessible and simple, styled like the other fields. */
function Select({ className, children, ...props }: ComponentProps<'select'>) {
  return (
    <select className={cn(fieldClassName, 'h-11 px-3.5', className)} {...props}>
      {children}
    </select>
  )
}

export { Select }
