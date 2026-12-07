
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { ROUTES } from '@/shared/lib/routes'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { BrandLogo } from '@/shared/components/layout/BrandLogo'
import { Container } from '@/shared/components/layout/Container'
import { PatternTiles } from '@/shared/components/layout/PatternTiles'

const CURRENT_YEAR = new Date().getFullYear()

export function SiteFooter() {
  const { t } = useTranslation()
  const { footer } = t

  return (
    <footer className="surface-brand relative isolate overflow-hidden">

      {/* Original Print it purple pattern */}
      <PatternTiles
        src="/patterns/pattern-purple.svg"
        tile={560}
        cols={5}
        rows={3}
        ratio={0.707}
        className="absolute inset-0 z-0 opacity-40"
      />

      <Container className="relative z-10 pt-14 pb-6 sm:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          <div className="space-y-3">
            <Link
              to={ROUTES.home}
              aria-label={t.nav.brandAria}
              className="inline-flex min-h-11 items-center"
            >
              <BrandLogo size="md" onBrand whitePrint />
            </Link>

            <p className="text-sm font-semibold">
              {footer.brandTitle}
            </p>

            <p className="text-sm text-muted-foreground">
              {footer.brandDesc}
            </p>

            <p className="pt-1 text-xs font-medium text-white/85">
              <bdi dir="ltr">{footer.slogan}</bdi>
            </p>
          </div>

          {footer.groups.map((group) => (
            <nav key={group.title} className="space-y-5">
              <h2 className="text-sm font-bold text-primary">
                {group.title}
              </h2>

              <ul className="space-y-0 text-sm">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={ROUTES[link.route as keyof typeof ROUTES]}
                      className="inline-flex min-h-11 items-center text-white/85 transition duration-300 hover:text-primary rtl:hover:-translate-x-1 ltr:hover:translate-x-1 motion-reduce:transition-none"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="space-y-5">
            <h2 className="text-sm font-bold text-primary">
              {footer.contact.title}
            </h2>

            <p className="text-sm leading-relaxed text-white/85">
              {footer.contact.desc}
            </p>

            <Link
              to={ROUTES.contact}
              className="group inline-flex min-h-11 items-center gap-2 border-b border-white/40 pb-1 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              {footer.contact.cta}

              <ArrowLeft className="size-4 transition-transform rtl:group-hover:-translate-x-1 ltr:-scale-x-100 ltr:group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-5 text-xs text-muted-foreground sm:flex-row">
          <span>
            © {CURRENT_YEAR} Print it — {footer.copyright}
          </span>

          <span>{footer.demo}</span>
        </div>
      </Container>
    </footer>
  )
}
