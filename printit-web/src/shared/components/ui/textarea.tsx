import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/utils'
import { fieldClassName } from './fieldStyles'

function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(fieldClassName, 'min-h-28 resize-y px-3.5 py-2.5', className)}
      {...props}
    />
  )
}

export { Textarea }
