import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { buttonVariants as siteVariants } from '@/shared/components/ui/buttonVariants'
import { cn } from '@/shop/shared/lib/utils'

type Variant = 'default' | 'dark' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link'
type Size = 'default' | 'sm' | 'lg' | 'icon'

function buttonVariants({
  variant = 'default',
  size = 'default',
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  const mapped = variant === 'dark' ? 'default' : variant === 'destructive' ? 'ghost' : variant
  return cn(
    siteVariants({ variant: mapped, size }),
    variant === 'destructive' && 'text-destructive',
    className,
  )
}

function Button({
  className,
  variant,
  size,
  render,
  nativeButton,
  ...props
}: Omit<ButtonPrimitive.Props, 'className'> & { className?: string; variant?: Variant; size?: Size }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={buttonVariants({ variant, size, className })}
      render={render}
      nativeButton={render ? (nativeButton ?? false) : nativeButton}
      {...props}
    />
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export { Button, buttonVariants }
