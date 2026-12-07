import { cva, type VariantProps } from 'class-variance-authority'

export const flowButtonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent',
    'text-sm font-semibold whitespace-nowrap transition-colors outline-none select-none cursor-pointer',
    'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/85',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/70',
        outline:
          'border-input bg-card text-card-foreground hover:border-highlight hover:bg-muted',
        ghost: 'text-foreground hover:bg-muted',
        link: 'text-highlight underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4',
        sm: 'h-9 px-3 text-xs',
        lg: 'h-12 px-6',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export type FlowButtonVariantProps = VariantProps<typeof flowButtonVariants>
