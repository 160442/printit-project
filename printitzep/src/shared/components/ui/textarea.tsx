import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/utils'
import { fieldClassName } from './fieldStyles'

function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(fieldClassName, 'min-h-28 resize-y py-2.5', className)}
      {...props}
    />
  )
}

export { Textarea }
