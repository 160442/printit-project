import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowDownLeft, ArrowLeft, Box } from 'lucide-react'
import { Link } from 'react-router'
import { ROUTES } from '@/shared/lib/routes'
import { Container } from '@/shared/components/layout/Container'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { cn } from '@/shared/lib/utils'
import { Reveal } from './Reveal'
import { SERVICES_ROUTES } from '@/features/services/routes'

// three.js is heavy: load it in its own chunk so the hero text appears instantly.
const PrinterHeroViewport = lazy(() =>
  import('@/features/printer-simulator').then((module) => ({
    default: module.PrinterHeroViewport,
  })),
)

/**
 * True shortly after the page has finished loading, so the heavy 3D files are
 * requested after the text, fonts and images instead of together with them.
 */
function useAfterPageLoad(delayMs = 300) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let timer: number | undefined
    const start = () => {
      timer = window.setTimeout(() => setReady(true), delayMs)
    }

    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })

    return () => {
      window.removeEventListener('load', start)
      window.clearTimeout(timer)
    }
  }, [delayMs])

  return ready
}

const heroButton = 'group h-12 gap-3 rounded-lg px-6 text-sm font-bold'

export function HeroSection() {
  const { t } = useTranslation()
  const { hero } = t.home
  const showPrinter = useAfterPageLoad()

  return (
    <section>
      {/* On large screens the hero is exactly one screen tall (minus the 4.75rem
          header and the 2rem announcement bar), so the whole printer is visible without scrolling. */}
      <Container className="grid items-center gap-4 py-8 lg:h-[calc(100svh-6.75rem)] lg:max-h-184 lg:min-h-136 lg:grid-cols-12 lg:gap-6 lg:py-6">
        {/* Text column: wider (7 of 12) so the 72px heading keeps its two lines */}
        <Reveal className="space-y-6 lg:col-span-7">
          <h1 className="isolate text-start text-[40px] font-bold leading-[1.3] text-foreground sm:text-[56px] lg:text-[62px] lg:leading-[93.6px] lg:tracking-[-1.8px]">
            <span className="lg:whitespace-nowrap">{hero.line1}</span>
            <br />
            <span className="lg:whitespace-nowrap">
              {hero.line2}{' '}
              {/* Yellow marker stroke under the last words, slightly tilted like the design */}
              <span className="relative inline-block">
                {hero.line3}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-10 h-2.5 -rotate-1 bg-primary sm:h-3 lg:bottom-2 lg:h-3.5"
                />
              </span>
            </span>
          </h1>

          <p className="max-w-xl text-base leading-7 text-foreground/90 lg:text-lg lg:leading-8">
            {hero.desc}
          </p>

          <div className="flex flex-wrap items-center gap-3">
              <Link
                to={SERVICES_ROUTES.newOrder}
                className={cn(buttonVariants({ size: 'lg' }), heroButton)}
              >
                {hero.ctaCustom}
                <ArrowLeft className="transition-transform ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
              </Link>

              <Link
                to={ROUTES.library}
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), heroButton)}
              >
                {hero.ctaLibrary}
                <ArrowDownLeft className="transition-transform ltr:-scale-x-100 rtl:group-hover:-translate-x-0.5 rtl:group-hover:translate-y-0.5 ltr:group-hover:translate-x-0.5 ltr:group-hover:translate-y-0.5" />
              </Link>
            </div>

          <p className="flex items-center gap-2 text-xs text-foreground/80 sm:text-sm">
            <Box className="size-4 shrink-0 text-foreground" aria-hidden="true" />
            {hero.note}
          </p>
        </Reveal>

        <Reveal delay={160} className="relative h-88 sm:h-112 lg:col-span-5 lg:h-full">
          {showPrinter && (
            <Suspense fallback={<div className="size-full" />}>
              <PrinterHeroViewport />
            </Suspense>
          )}

          <div className="pointer-events-none absolute end-0 top-2 z-10 sm:top-6 lg:end-4">
            <div className="hero-badge relative -rotate-12">
              <span className="block w-28 rounded-2xl bg-brand px-4 py-3 text-center text-xs font-bold leading-snug text-brand-foreground shadow-lg">
                {hero.badge}
              </span>
              <span
                aria-hidden="true"
                className="absolute -end-1.5 -top-1.5 size-3.5 rounded-full bg-primary ring-2 ring-background"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}