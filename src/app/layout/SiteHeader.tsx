import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ArrowLeft, LogOut, Menu, ShoppingCart, User, X } from 'lucide-react'
import { ROUTES } from '@/shared/lib/routes'
import { SERVICES_ROUTES } from '@/features/services/routes'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { cn } from '@/shared/lib/utils'
import { selectCartCount, useCartStore } from '@/features/cart/store/cart.store'
import { useAuthStore, useLogout } from '@/features/auth'
import { NotificationsBell } from '@/features/notifications/components/NotificationsBell'
import { BrandLogo } from '@/shared/components/layout/BrandLogo'
import { Container } from '@/shared/components/layout/Container'
import { LanguageMenu } from '@/shared/components/layout/LanguageMenu'
import { ThemeToggle } from '@/shared/components/layout/ThemeToggle'

/* Navbar link styles: the active page is bold and underlined, as in the design. */

// whitespace-nowrap: a link never wraps onto two lines ("من نحن", "تتبع الطلب").
// Slightly tighter between 1024px and 1280px, normal size from xl.
const linkClass =
  'inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2 py-2 text-[13px] transition-colors duration-200 xl:px-3 xl:text-sm'

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    linkClass,
    isActive
      ? 'font-bold text-foreground underline decoration-2 underline-offset-[10px] dark:decoration-primary'
      : 'font-medium text-foreground/80 hover:text-foreground',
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

  // "طلباتي" and "تتبع الطلب" only make sense for a signed-in customer.
  const navItems = (
    <>
      <NavLink
        to={ROUTES.home}
        end
        className={({ isActive }) => navLinkClass({ isActive: isActive && !onHowItWorks })}
        onClick={closeMenu}
      >
        {t.nav.home}
      </NavLink>

      {/* خدماتنا */}
      <NavLink
        to={SERVICES_ROUTES.root}
        className={() => navLinkClass({ isActive: pathname.startsWith('/services') })}
        onClick={closeMenu}
      >
        {t.nav.services}
      </NavLink>

      <NavLink to={ROUTES.library} className={navLinkClass} onClick={closeMenu}>
        {t.nav.library}
      </NavLink>

      <NavLink to={ROUTES.about} className={navLinkClass} onClick={closeMenu}>
        {t.nav.about}
      </NavLink>

      <NavLink to={ROUTES.contact} className={navLinkClass} onClick={closeMenu}>
        {t.nav.contact}
      </NavLink>

      {user && (
        <NavLink to={ROUTES.orders} className={navLinkClass} onClick={closeMenu}>
          {t.nav.orders}
        </NavLink>
      )}
    </>
  )

  const loginButton = (
    <Link
      to={ROUTES.login}
      onClick={closeMenu}
      className={cn(
        buttonVariants({ size: 'lg' }),
        'group h-11 gap-2.5 whitespace-nowrap rounded-lg px-4 text-sm font-bold xl:px-5',
      )}
    >
      {t.nav.login}
      <ArrowLeft className="transition-transform ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
    </Link>
  )

  const userBox = user ? (
    <div className="flex h-11 items-center gap-2 rounded-lg bg-muted ps-2 pe-1.5 xl:ps-3">
      {/* The name only shows from xl: between 1024 and 1280px only the logout icon is shown */}
      <span className="hidden max-w-32 truncate whitespace-nowrap text-sm font-bold xl:inline">
        {user.fullName}
      </span>
      <button
        type="button"
        onClick={() => {
          closeMenu()
          logout()
        }}
        aria-label={t.nav.logout}
        title={`${user.fullName} — ${t.nav.logout}`}
        className="inline-flex size-11 min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md outline-none transition-colors hover:bg-background focus-visible:ring-2 focus-visible:ring-ring"
      >
        <LogOut className="size-4 rtl:-scale-x-100" />
      </button>
    </div>
  ) : null

  const cartLink = (
    <Link
      to={ROUTES.cart}
      onClick={closeMenu}
      aria-label={t.nav.cart}
      title={t.nav.cart}
      className="relative inline-flex size-11 items-center justify-center rounded-lg text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ShoppingCart className="size-5" />
      {cartCount > 0 && (
        <span className="absolute -end-0.5 -top-0.5 min-w-4 rounded-full bg-primary px-1 text-[10px] font-bold leading-4 text-primary-foreground">
          {cartCount}
        </span>
      )}
    </Link>
  )

  const accountLink = user ? (
    <Link
      to={ROUTES.account}
      onClick={closeMenu}
      aria-label="حسابي"
      title="حسابي"
      className="relative inline-flex size-11 items-center justify-center rounded-lg text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
    >
      <User className="size-5" />
    </Link>
  ) : null

  return (
    <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur-sm">
      {/* Same container width as the rest of the project (no max-w override) */}
      <Container className="flex h-[72px] items-center gap-3 lg:h-[76px] xl:gap-4">
        {/* Brand logo */}
        <Link to={ROUTES.home} aria-label={t.nav.brandAria} onClick={closeMenu} className="inline-flex min-h-11 shrink-0 items-center">
          <BrandLogo size="sm" animated />
        </Link>

        {/* Desktop navigation: gap-0 below xl, gap-0.5 from xl */}
        <nav className="hidden items-center lg:flex xl:gap-0.5">{navItems}</nav>

        {/* Actions: pushed to the opposite edge. Order (RTL): theme, language, login, cart */}
        <div className="ms-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />
            {/* Between 1024 and 1280px the language name is hidden (flag + chevron stay).
                The selector targets only the trigger button's label, not the dropdown items. */}
            <LanguageMenu className="lg:max-xl:[&>button>span]:hidden" />
            {isInitializing ? null : (userBox ?? loginButton)}
          </div>

          {user && <NotificationsBell />}
          {cartLink}
          {accountLink}

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border bg-card outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="border-t bg-card lg:hidden">
          <Container className="space-y-4 py-4">
            <nav className="flex flex-col">{navItems}</nav>

            <div className="flex flex-wrap items-center gap-3 border-t pt-4">
              <ThemeToggle />
              <LanguageMenu />
            </div>

            <div className="flex">
              {isInitializing ? null : user ? (
                <div className="flex w-full items-center justify-between gap-3">
                  <span className="truncate text-sm font-semibold">
                    {t.nav.welcome} {user.fullName}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu()
                      logout()
                    }}
                    className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'min-h-11 px-4')}
                  >
                    {t.nav.logout}
                  </button>
                </div>
              ) : (
                <div className="w-full [&>a]:w-full">{loginButton}</div>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}