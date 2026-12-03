import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { CHECKOUT_ROUTES } from '@/features/checkout/routes'
import { ORDERS_ROUTES } from '@/features/orders/routes'
import { SERVICES_ROUTES } from '@/features/services/routes'
import { PageLoading } from '@/shared/components/feedback/page-state'
import { SiteLayout } from './layout/site-layout'
import { ScrollManager } from './scroll-manager'

// Each page is its own chunk, downloaded only when its route is opened.
const ServicesShowcasePage = lazy(() =>
  import('@/pages/services-showcase-page').then((m) => ({ default: m.ServicesShowcasePage })),
)
const ServicesPage = lazy(() => import('@/pages/services-page').then((m) => ({ default: m.ServicesPage })))
const OrderFlowPage = lazy(() => import('@/pages/order-flow-page').then((m) => ({ default: m.OrderFlowPage })))
const CheckoutPage = lazy(() => import('@/pages/checkout-page').then((m) => ({ default: m.CheckoutPage })))
const OrdersPage = lazy(() => import('@/pages/orders-page').then((m) => ({ default: m.OrdersPage })))
const OrderTrackingPage = lazy(() =>
  import('@/pages/order-tracking-page').then((m) => ({ default: m.OrderTrackingPage })),
)

export function AppRouter() {
  return (
    <>
      <ScrollManager />
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path={SERVICES_ROUTES.root} element={<ServicesShowcasePage />} />
            <Route path={SERVICES_ROUTES.newOrder} element={<ServicesPage />} />
            <Route path={SERVICES_ROUTES.fromImage} element={<OrderFlowPage type="FROM_IMAGE" />} />
            <Route path={SERVICES_ROUTES.brokenPart} element={<OrderFlowPage type="BROKEN_PART" />} />
            <Route path={`${CHECKOUT_ROUTES.root}/:quoteId`} element={<CheckoutPage />} />
            <Route path={ORDERS_ROUTES.root} element={<OrdersPage />} />
            <Route path={`${ORDERS_ROUTES.root}/:orderId`} element={<OrderTrackingPage />} />
          </Route>

          <Route path="*" element={<Navigate to={SERVICES_ROUTES.root} replace />} />
        </Routes>
      </Suspense>
    </>
  )
}
