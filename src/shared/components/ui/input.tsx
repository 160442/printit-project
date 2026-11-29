import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/utils'
import { fieldClassName } from './fieldStyles'

function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input className={cn(fieldClassName, 'h-11', className)} {...props} />
}

export { Input }
