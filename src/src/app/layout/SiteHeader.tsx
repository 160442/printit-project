import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { LogOut, Menu, ShoppingCart, X } from 'lucide-react'
import { ROUTES } from '@/shared/lib/routes'
import { SERVICES_ROUTES } from '@/features/services/routes'
import { Button } from '@/shared/components/ui/button'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { cn } from '@/shared/lib/utils'
import { selectCartCount, useCartStore } from '@/shop/features/cart/store/cart.store'
import { useAuthStore, useLogout } from '@/features/auth'
import { BrandLogo } from '@/shared/components/layout/BrandLogo'
import { Container } from '@/shared/components/layout/Container'
import { HeaderControls } from '@/shared/components/layout/HeaderControls'

/* Navbar link styles */

const linkClass =
  'rounded-lg bg-transparent px-3 py-2 text-sm transition-colors duration-200'

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    linkClass,
    isActive
      ? 'font-bold text-[#3b1d55] bg-transparent shadow-none'
      : 'font-medium text-muted-foreground hover:text-[#3b1d55]',
  )
}

export function SiteHeader() {
  const { t } = useTranslation()
  const user = useAuthStore((state) => state.user)
  const isInitializing = useAuthStore((state) => state.isInitializing)
  const logout = useLogout()
  const cartCount = useCartStore(selectCartCount)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const onHowItWorks = pathname === ROUTES.home && hash === '#how-it-works'

  const closeMenu = () => setMenuOpen(false)

  const navItems = (
    <>
      <NavLink
        to={ROUTES.home}
        end
        className={({ isActive }) =>
          navLinkClass({ isActive: isActive && !onHowItWorks })
        }
        onClick={closeMenu}
      >
        {t.nav.home}
      </NavLink>

      <NavLink
        to={ROUTES.howItWorks}
        className={() => navLinkClass({ isActive: onHowItWorks })}
        onClick={closeMenu}
      >
        {t.nav.howItWorks}
      </NavLink>

      <NavLink
        to={ROUTES.library}
        className={navLinkClass}
        onClick={closeMenu}
      >
        {t.nav.library}
      </NavLink>

      {/* خدماتنا: نشطة على كل صفحات /services (العرض + خطوات الطلب) */}
      <NavLink
        to={SERVICES_ROUTES.root}
        className={() => navLinkClass({ isActive: pathname.startsWith('/services') })}
        onClick={closeMenu}
      >
        {t.nav.services}
      </NavLink>

      <NavLink
        to={ROUTES.orders}
        className={navLinkClass}
        onClick={closeMenu}
      >
        {t.nav.orders}
      </NavLink>

      <NavLink
        to={ROUTES.help}
        className={navLinkClass}
        onClick={closeMenu}
      >
        {t.nav.help}
      </NavLink>

      <NavLink
        to={ROUTES.about}
        className={navLinkClass}
        onClick={closeMenu}
      >
        {t.nav.about}
      </NavLink>

      <NavLink
        to={ROUTES.contact}
        className={navLinkClass}
        onClick={closeMenu}
      >
        {t.nav.contact}
      </NavLink>
    </>
  )

  return (
    <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between gap-4">

        {/* Brand Logo */}

        <Link
          to={ROUTES.home}
          aria-label={t.nav.brandAria}
          onClick={closeMenu}
        >
          <BrandLogo size="sm" animated />
        </Link>

        {/* Desktop Navigation */}

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems}
        </nav>

        {/* Header Actions */}

        <div className="flex items-center gap-2">
          <HeaderControls />

          <Link
            to={ROUTES.cart}
            onClick={closeMenu}
            aria-label={t.nav.cart}
            title={t.nav.cart}
            className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'relative')}
          >
            <ShoppingCart />
            {cartCount > 0 && (
              <span className="absolute -end-1 -top-1 min-w-4 rounded-full bg-primary px-1 text-[10px] font-bold leading-4 text-primary-foreground">
                {cartCount}
              </span>
            )}
          </Link>

          <div className="hidden items-center gap-2 lg:flex">
            {isInitializing ? null : user ? (
              <>
                <span className="max-w-32 truncate text-xs font-semibold">
                  {user.fullName}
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
                  className={buttonVariants({
                    variant: 'ghost',
                    size: 'sm',
                  })}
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

          {/* Mobile Menu Button */}

          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </Container>

      {/* Mobile Navigation */}

      {menuOpen && (
        <div className="border-t bg-card lg:hidden">
          <Container className="space-y-4 py-4">

            <nav className="flex flex-col">
              {navItems}
            </nav>

            <div className="flex items-center gap-2 border-t pt-4">
              {isInitializing ? null : user ? (
                <>
                  <span className="flex-1 truncate text-sm font-semibold">
                    {t.nav.welcome} {user.fullName}
                  </span>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={logout}
                  >
                    {t.nav.logout}
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    to={ROUTES.login}
                    onClick={closeMenu}
                    className={cn(
                      buttonVariants({
                        variant: 'outline',
                        size: 'sm',
                      }),
                      'flex-1',
                    )}
                  >
                    {t.nav.login}
                  </Link>

                  <Link
                    to={ROUTES.register}
                    onClick={closeMenu}
                    className={cn(
                      buttonVariants({ size: 'sm' }),
                      'flex-1',
                    )}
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