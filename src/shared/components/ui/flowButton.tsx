import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cn } from '@/shared/lib/utils'
import { flowButtonVariants, type FlowButtonVariantProps } from './flowButtonVariants'

type FlowButtonProps = ButtonPrimitive.Props & FlowButtonVariantProps

/**
 * Button of the services / checkout / orders screens, exactly as they were designed.
 * The site-wide `Button` adds a sweep animation and a hover shadow these screens do not use.
 */
function FlowButton({ className, variant, size, ...props }: FlowButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(flowButtonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { FlowButton }
