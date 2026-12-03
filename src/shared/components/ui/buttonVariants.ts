
import { cva, type VariantProps } from 'class-variance-authority'

export const buttonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent',
    'text-sm font-semibold whitespace-nowrap outline-none select-none cursor-pointer',
    'transition-[color,background-color,border-color,box-shadow] duration-300 hover:shadow-md hover:shadow-[#3b1d55]/20',
    'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground hover:border-[#3b1d55]/50 hover:bg-primary/85 dark:hover:border-white/60',
        secondary:
          'bg-secondary text-secondary-foreground hover:border-highlight/50 hover:bg-secondary/70',
        outline:
          'border-input bg-card text-card-foreground hover:border-highlight hover:bg-muted',
        ghost:
          'text-foreground hover:border-highlight/40 hover:bg-muted',
        link:
          'text-highlight underline-offset-4 hover:underline hover:shadow-none',
      },

      size: {
        default: 'h-10 px-4',
        sm: 'h-9 px-3 text-xs',
        lg: 'h-12 px-6',
        icon: 'size-10',
      },

      // 'default' lets the variant pick its own effect (see compoundVariants),
      // so every button in the site moves the same way. 'none' opts out.
      effect: {
        default: '',
        none: '',
        stingray: 'btn-effect--stingray',
        sweep: 'btn-effect--sweep',
        inverse: 'btn-effect--inverse',
      },
    },

    compoundVariants: [
      { variant: 'default', effect: 'default', className: 'btn-effect--stingray' },
      { variant: 'outline', effect: 'default', className: 'btn-effect--sweep' },
    ],

    defaultVariants: {
      variant: 'default',
      size: 'default',
      effect: 'default',
    },
  },
)

export type ButtonVariantProps = VariantProps<typeof buttonVariants>
