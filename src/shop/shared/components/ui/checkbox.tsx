import type { InputHTMLAttributes } from 'react'
import { cn } from '@/shop/shared/lib/utils'

export function Checkbox({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type="checkbox"
      className={cn(
        'size-4 shrink-0 cursor-pointer accent-[#ffcc09] disabled:cursor-not-allowed',
        className,
      )}
      {...props}
    />
  )
}
