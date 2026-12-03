import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/shop/shared/lib/utils'
import { Container } from './Container'

/** Full-width closing band. Yellow by default; `tone="purple"` flips the colours. */
export function CtaBand({
  eyebrow,
  title,
  label,
  to,
  tone = 'yellow',
}: {
  eyebrow: string
  title: string
  label: string
  to: string
  tone?: 'yellow' | 'purple'
}) {
  const yellow = tone === 'yellow'
  return (
    <section className={yellow ? 'bg-[#ffcc09]' : 'bg-[#3b1d55]'}>
      <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-center sm:justify-between sm:py-14">
        <div>
          <p className={cn('text-xs', yellow ? 'text-foreground' : 'text-[#ffcc09]')}>{eyebrow}</p>
          <h2 className={cn('mt-3 text-4xl font-extrabold leading-tight sm:text-5xl', yellow ? 'text-foreground' : 'text-white')}>
            {title}
          </h2>
        </div>
        <Link
          to={to}
          className={cn(
            'inline-flex h-11 items-center justify-center gap-3 self-start px-6 text-sm font-bold transition-colors focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:outline-none',
            yellow
              ? 'bg-[#3b1d55] text-white hover:bg-[#2a1340] focus-visible:ring-[#3b1d55]/40 focus-visible:ring-offset-[#ffcc09]'
              : 'bg-[#ffcc09] text-[#3b1d55] hover:bg-[#e6b800] focus-visible:ring-[#ffcc09]/60 focus-visible:ring-offset-[#3b1d55]',
          )}
        >
          {label}
          <ArrowLeft className="size-4" />
        </Link>
      </Container>
    </section>
  )
}
