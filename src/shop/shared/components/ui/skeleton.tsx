import type { HTMLAttributes } from 'react'
import { cn } from '@/shop/shared/lib/utils'

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('animate-pulse bg-[#e0e4f0]', className)} {...props} />
}
