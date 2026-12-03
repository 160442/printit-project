import type { InputHTMLAttributes } from 'react'
import { cn } from '@/shop/shared/lib/utils'

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'h-11 w-full rounded-[4px] border border-border bg-card px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#ffcc09] focus:ring-3 focus:ring-[#ffcc09]/15 disabled:cursor-not-allowed disabled:bg-muted',
        className,
      )}
      {...props}
    />
  )
}
