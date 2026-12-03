import type { ReactNode } from 'react'
import { AlertCircle, CheckCircle2 } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

interface AlertProps {
  variant: 'error' | 'success'
  children: ReactNode
  className?: string
}

const styles = {
  error: { icon: AlertCircle, classes: 'bg-destructive/10 text-destructive', role: 'alert' },
  success: { icon: CheckCircle2, classes: 'bg-success/10 text-success', role: 'status' },
} as const

function Alert({ variant, children, className }: AlertProps) {
  const { icon: Icon, classes, role } = styles[variant]
  return (
    <div
      role={role}
      className={cn(
        'flex items-start gap-2.5 rounded-lg p-3 text-xs font-medium',
        classes,
        className,
      )}
    >
      <Icon className="mt-px size-4 shrink-0" />
      <span>{children}</span>
    </div>
  )
}

export { Alert }
