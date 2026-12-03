import type { TextareaHTMLAttributes } from 'react'
import { cn } from '@/shop/shared/lib/utils'

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'min-h-28 w-full resize-y border border-border bg-card px-4 py-3 text-sm text-[#2a1340] outline-none transition placeholder:text-muted-foreground focus:border-[#ffcc09] focus:ring-3 focus:ring-[#ffcc09]/15',
        className,
      )}
      {...props}
    />
  )
}
