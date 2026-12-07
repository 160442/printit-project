
import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cn } from '@/shared/lib/utils'
import { buttonVariants, type ButtonVariantProps } from './buttonVariants'

type ButtonProps = ButtonPrimitive.Props & ButtonVariantProps

function Button({
  className,
  variant,
  size,
  effect,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size, effect }),
        className,
      )}
      {...props}
    />
  )
}

export { Button }
