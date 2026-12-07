import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/utils'

function Label({ className, ...props }: ComponentProps<'label'>) {
  return (
    <label className={cn('block text-xs font-semibold', className)} {...props} />
  )
}

export { Label }
