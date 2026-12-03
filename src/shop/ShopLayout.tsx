import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useShopTranslation } from '@/shop/i18n/useShopTranslation'
import { ToastProvider } from '@/shop/shared/components/ui/toast'

/** Wraps the shop pages: language, background pattern and toast messages. */
export function ShopLayout() {
  const { lang } = useTranslation()
  useShopTranslation(lang)

  return (
    <ToastProvider>
      {/* key: re-render the original text when the language changes */}
      <div key={lang} className="shop-scope min-h-full">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </div>
    </ToastProvider>
  )
}
