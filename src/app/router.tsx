import { Navigate, Route, Routes } from 'react-router'
import { CHECKOUT_ROUTES } from '@/features/checkout/routes'
import { ORDERS_ROUTES } from '@/features/orders/routes'
import { SERVICES_ROUTES } from '@/features/services'
import { CheckoutPage } from '@/pages/checkout-page'
import { OrderFlowPage } from '@/pages/order-flow-page'
import { OrderTrackingPage } from '@/pages/order-tracking-page'
import { OrdersPage } from '@/pages/orders-page'
import { ServicesPage } from '@/pages/services-page'
import { ServicesShowcasePage } from '@/pages/services-showcase-page'
import { SiteLayout } from './layout/site-layout'
import { ScrollManager } from './scroll-manager'

export function AppRouter() {
  return (
    <>
      <ScrollManager />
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
    </>
  )
}
