import type { SelectHTMLAttributes } from 'react'
import { cn } from '@/shop/shared/lib/utils'

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'h-11 w-full cursor-pointer rounded-[4px] border border-border bg-card px-3 text-sm text-[#2a1340] outline-none transition focus:border-[#ffcc09] focus:ring-3 focus:ring-[#ffcc09]/15',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  )
}
