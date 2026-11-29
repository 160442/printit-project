import { Link } from 'react-router'
import { ROUTES } from '@/shared/lib/routes'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { BrandLogo } from '@/shared/components/layout/BrandLogo'
import { Container } from '@/shared/components/layout/Container'

const CURRENT_YEAR = new Date().getFullYear()

export function SiteFooter() {
  const { t } = useTranslation()

  return (
    <footer className="border-t bg-card py-8">
      <Container className="flex flex-col items-center justify-between gap-6 text-xs text-muted-foreground md:flex-row">
        <div className="flex flex-col items-center gap-3 text-center md:flex-row md:text-start">
          <BrandLogo size="sm" />
          <p className="font-medium text-foreground">{t.footer.tagline}</p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-5">
          <Link to={ROUTES.home} className="hover:text-highlight">
            {t.nav.home}
          </Link>
          <Link to={ROUTES.howItWorks} className="hover:text-highlight">
            {t.nav.howItWorks}
          </Link>
          <Link to={ROUTES.help} className="hover:text-highlight">
            {t.nav.help}
          </Link>
          <span>
            © {CURRENT_YEAR} Print it · {t.footer.rights}
          </span>
        </nav>
      </Container>
    </footer>
  )
}
