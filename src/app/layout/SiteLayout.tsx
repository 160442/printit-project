import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { CtaStrip } from './CtaStrip'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

/** Header + page + footer, used by the public pages. */
export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </main>
      <CtaStrip />
      <SiteFooter />
    </div>
  )
}