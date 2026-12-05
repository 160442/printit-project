import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { Reveal } from '@/features/home/components/Reveal'
import { Container } from '@/shared/components/layout/Container'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { usePageText } from '@/shared/i18n/pages'
import { ROUTES } from '@/shared/lib/routes'
import { cn } from '@/shared/lib/utils'

/** The yellow band right above the footer: "خلّي الباقي علينا." */
export function CtaStrip() {
  const { strip } = usePageText()

  return (
    <section className="relative isolate overflow-hidden bg-primary text-[#3b1d55]">
      {/* One CSS background instead of a grid of tiles: a single, cached request. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/patterns/pattern-yellow.svg')] bg-cover bg-center bg-no-repeat"
      />

      <Container className="py-12 sm:py-14">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <p className="text-xs font-medium sm:text-sm">{strip.eyebrow}</p>
            <h2 className="text-balance text-3xl font-extrabold leading-snug sm:text-4xl">
              {strip.title}
            </h2>
          </div>

          <Link
            to={ROUTES.contact}
            className={cn(buttonVariants({ size: 'lg', effect: 'inverse' }), 'group')}
          >
            {strip.cta}
            <ArrowLeft className="transition-transform rtl:group-hover:-translate-x-1 ltr:-scale-x-100 ltr:group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </Container>
    </section>
  )
}