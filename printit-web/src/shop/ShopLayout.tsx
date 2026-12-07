import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useShopTranslation } from '@/shop/i18n/useShopTranslation'
import { ToastProvider } from '@/shop/shared/components/ui/toast'
import { cn } from '@/shop/shared/lib/utils'

/**
 * Wraps the shop pages: language, background pattern and toast messages.
 *
 * `flow` is for the services / checkout / orders screens: they get the same page
 * background, fonts and dark mode, but keep their own corner radii (see `.svc-scope` in shop.css).
 */
export function ShopLayout({ flow = false }: { flow?: boolean }) {
  const { lang } = useTranslation()
  useShopTranslation(lang)

  return (
    <ToastProvider>
      {/* key: re-render the original text when the language changes */}
      <div key={lang} className={cn('shop-scope min-h-full', flow && 'svc-scope')}>
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </div>
    </ToastProvider>
  )
}
