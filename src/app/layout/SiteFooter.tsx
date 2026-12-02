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
      <PatternTiles
        src="/patterns/pattern-purple.svg"
        tile={560}
        cols={5}
        rows={2}
        className="absolute inset-0 -z-10"
      />

      <Container className="py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-4">
            <Link to={ROUTES.home} aria-label={t.nav.brandAria} className="inline-block">
              <BrandLogo size="md" onBrand />
            </Link>
            <p className="text-sm font-semibold">{footer.brandTitle}</p>
            <p className="text-sm text-muted-foreground">{footer.brandDesc}</p>
            <p dir="ltr" className="text-start text-xs font-medium text-muted-foreground">
              {footer.slogan}
            </p>
          </div>

          {footer.groups.map((group) => (
            <nav key={group.title} className="space-y-4 md:col-span-2">
              <h2 className="text-sm font-bold text-primary">{group.title}</h2>
              <ul className="space-y-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={ROUTES[link.route as keyof typeof ROUTES]}
                      className="text-white/85 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="space-y-4 md:col-span-4">
            <h2 className="text-sm font-bold text-primary">{footer.contact.title}</h2>
            <p className="text-sm leading-relaxed text-white/85">{footer.contact.desc}</p>
            <Link
              to={ROUTES.help}
              className="group inline-flex items-center gap-2 border-b border-white/40 pb-1 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              <ArrowLeft className="size-4 transition-transform rtl:group-hover:-translate-x-1 ltr:-scale-x-100 ltr:group-hover:translate-x-1" />
              {footer.contact.cta}
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-5 text-xs text-muted-foreground sm:flex-row">
          <span>
            © {CURRENT_YEAR} Print it — {footer.copyright}
          </span>
          <span>{footer.demo}</span>
        </div>
      </Container>
    </footer>
  )
}