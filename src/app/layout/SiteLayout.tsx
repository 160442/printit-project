import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router'
import { SERVICES_ROUTES } from '@/features/services/routes'
import { AnnouncementBar } from '@/shared/components/layout/AnnouncementBar'
import { CtaStrip } from './CtaStrip'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

/** Header + page + footer, used by the public pages. */
export function SiteLayout() {
  const { pathname } = useLocation()
  // The services showcase ends with its own yellow band (leading to the order flow),
  // so the shared one is skipped there to avoid showing it twice.
  const isOrderFlow = pathname.startsWith('/services/') || pathname.startsWith('/request')
  const showCtaStrip = pathname !== SERVICES_ROUTES.root && !isOrderFlow

  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </main>
      {showCtaStrip && <CtaStrip />}
      <SiteFooter />
    </div>
  )
}