import { lazy, Suspense } from 'react'
import { Link } from 'react-router'
import { ROUTES } from '@/shared/lib/routes'
import { Container } from '@/shared/components/layout/Container'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useAuthStore } from '@/features/auth'

// three.js is heavy: load it in its own chunk so the hero text appears instantly.
const PrinterHeroViewport = lazy(() =>
  import('@/features/printer-simulator').then((module) => ({
    default: module.PrinterHeroViewport,
  })),
)

export function HeroSection() {
  const { t } = useTranslation()
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const { hero } = t.home

  const primaryCta = isAuthenticated
    ? { to: ROUTES.help, label: hero.ctaHelp }
    : { to: ROUTES.register, label: hero.ctaRegister }

  return (
    <Container className="grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
      <div className="space-y-6 lg:col-span-5">
        <h1 className="text-balance text-4xl font-extrabold leading-tight sm:text-5xl">
          {hero.line1}
          <br />
          {hero.line2}
          <br />
          <span className="text-highlight">{hero.line3}</span>
        </h1>

        <p className="max-w-md text-base leading-relaxed text-muted-foreground">
          {hero.desc}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Link to={primaryCta.to} className={buttonVariants({ size: 'lg' })}>
            {primaryCta.label}
          </Link>
          <Link
            to={ROUTES.howItWorks}
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
          >
            {hero.ctaSteps}
          </Link>
        </div>

        <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {hero.tags.map((tag, index) => (
            <li key={tag} className="flex items-center gap-3">
              {index > 0 && <span aria-hidden="true">·</span>}
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-2.5 lg:col-span-7">
        <Suspense
          fallback={<div className="h-95 rounded-2xl border bg-card sm:h-115 lg:h-130" />}
        >
          <PrinterHeroViewport />
        </Suspense>
        <div className="flex items-center justify-between px-1 text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">{hero.visualCaption}</span>
          <span className="font-bold tabular-nums text-highlight">{hero.visualPrecision}</span>
        </div>
      </div>
    </Container>
  )
}
