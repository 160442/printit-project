import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { LogOut, Menu, X } from 'lucide-react'
import { ROUTES } from '@/shared/lib/routes'
import { Button } from '@/shared/components/ui/button'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { cn } from '@/shared/lib/utils'
import { useAuthStore } from '@/features/auth'
import { SERVICES_ROUTES } from '@/features/services'
import { useServicesTranslation } from '@/features/services/hooks/use-services-translation'
import { BrandLogo } from '@/shared/components/layout/BrandLogo'
import { Container } from '@/shared/components/layout/Container'
import { HeaderControls } from '@/shared/components/layout/HeaderControls'

const linkClass =
  'rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:text-highlight'

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(linkClass, isActive ? 'text-highlight' : 'text-muted-foreground')
}

export function SiteHeader() {
  const { t } = useTranslation()
  const { t: servicesT } = useServicesTranslation()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const navItems = (
    <>
      <NavLink to={ROUTES.home} end className={navLinkClass} onClick={closeMenu}>
        {t.nav.home}
      </NavLink>
      <Link
        to={ROUTES.howItWorks}
        className={cn(linkClass, 'text-muted-foreground')}
        onClick={closeMenu}
      >
        {t.nav.howItWorks}
      </Link>
      <NavLink to={SERVICES_ROUTES.root} className={navLinkClass} onClick={closeMenu}>
        {servicesT.nav.services}
      </NavLink>
      <NavLink to={ROUTES.help} className={navLinkClass} onClick={closeMenu}>
        {t.nav.help}
      </NavLink>
    </>
  )

  return (
    <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to={ROUTES.home} aria-label={t.nav.brandAria} onClick={closeMenu}>
          <BrandLogo size="sm" animated />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">{navItems}</nav>

        <div className="flex items-center gap-2">
          <HeaderControls />

          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <>
                <span className="max-w-32 truncate text-xs font-semibold">
                  {user.name}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={logout}
                  aria-label={t.nav.logout}
                  title={t.nav.logout}
                >
                  <LogOut className="rtl:-scale-x-100" />
                </Button>
              </>
            ) : (
              <>
                <Link
                  to={ROUTES.login}
                  className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                >
                  {t.nav.login}
                </Link>
                <Link
                  to={ROUTES.register}
                  className={buttonVariants({ size: 'sm' })}
                >
                  {t.nav.register}
                </Link>
              </>
            )}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </Container>

      {menuOpen && (
        <div className="border-t bg-card md:hidden">
          <Container className="space-y-4 py-4">
            <nav className="flex flex-col">{navItems}</nav>

            <div className="flex items-center gap-2 border-t pt-4">
              {user ? (
                <>
                  <span className="flex-1 truncate text-sm font-semibold">
                    {t.nav.welcome} {user.name}
                  </span>
                  <Button variant="outline" size="sm" onClick={logout}>
                    {t.nav.logout}
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    to={ROUTES.login}
                    onClick={closeMenu}
                    className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'flex-1')}
                  >
                    {t.nav.login}
                  </Link>
                  <Link
                    to={ROUTES.register}
                    onClick={closeMenu}
                    className={cn(buttonVariants({ size: 'sm' }), 'flex-1')}
                  >
                    {t.nav.register}
                  </Link>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
