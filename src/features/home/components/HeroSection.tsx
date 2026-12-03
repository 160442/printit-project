import { lazy, Suspense, useEffect, useState } from 'react'
import { Box } from 'lucide-react'
import { Link } from 'react-router'
import { ROUTES } from '@/shared/lib/routes'
import { Container } from '@/shared/components/layout/Container'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { Reveal } from './Reveal'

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

export function HeroSection() {
  const { t } = useTranslation()
  const { hero } = t.home
  const showPrinter = useAfterPageLoad()

  return (
    <section>
      {/* On large screens the hero is exactly one screen tall (minus the 4rem
          header), so the whole printer is visible without scrolling. */}
      <Container className="grid items-center gap-4 py-8 lg:h-[calc(100svh-4rem)] lg:max-h-184 lg:min-h-136 lg:grid-cols-12 lg:gap-10 lg:py-6">
        <Reveal className="space-y-6 lg:col-span-5">
          <h1 className="text-balance text-4xl font-extrabold leading-tight sm:text-5xl">
            {hero.line1}
            <br />
            {hero.line2} <span className="text-highlight">{hero.line3}</span>
          </h1>

          <p className="max-w-md text-base leading-relaxed text-muted-foreground">{hero.desc}</p>

          
<div className="flex flex-wrap items-center gap-3">
  <Link
    to={ROUTES.help}
    className={buttonVariants({ size: 'lg' })}
  >
    {hero.ctaCustom}
  </Link>

  <Link
    to={ROUTES.library}
    className={buttonVariants({ variant: 'outline', size: 'lg' })}
  >
    {hero.ctaLibrary}
  </Link>
</div>


          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <Box className="size-4 shrink-0 text-highlight" aria-hidden="true" />
            {hero.note}
          </p>
        </Reveal>

        <Reveal delay={160} className="relative h-88 sm:h-112 lg:col-span-7 lg:h-full">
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