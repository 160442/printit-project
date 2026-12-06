import { lazy, Suspense } from 'react'

import { Navigate, Route, Routes, useParams } from 'react-router'
import { ROUTES } from '@/shared/lib/routes'
import { env } from '@/shared/lib/env'
import { HomePage } from '@/pages/HomePage'
import { ShopLayout } from '@/shop/ShopLayout'
import { GuestRoute } from './GuestRoute'
import { ProtectedRoute } from './ProtectedRoute'
import { SiteLayout } from './layout/SiteLayout'
import { ScrollManager } from './ScrollManager'

// Each page is downloaded only when the visitor opens it.
const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const ContactPage = lazy(() => import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })))
const LoginPage = lazy(() => import('@/pages/LoginPage').then((m) => ({ default: m.LoginPage })))
const RegisterPage = lazy(() => import('@/pages/RegisterPage').then((m) => ({ default: m.RegisterPage })))
const ServicesShowcasePage = lazy(() => import('@/pages/ServicesShowcasePage').then((m) => ({ default: m.ServicesShowcasePage })))
const ProductsPage = lazy(() => import('@/pages/ProductsPage').then((m) => ({ default: m.ProductsPage })))
const ProductDetailsPage = lazy(() => import('@/pages/ProductDetailsPage').then((m) => ({ default: m.ProductDetailsPage })))
const CartPage = lazy(() => import('@/pages/CartPage').then((m) => ({ default: m.CartPage })))
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })))
const OrderConfirmationPage = lazy(() => import('@/pages/OrderConfirmationPage').then((m) => ({ default: m.OrderConfirmationPage })))
const OrdersPage = lazy(() => import('@/pages/OrdersPage').then((m) => ({ default: m.OrdersPage })))
const TrackingPage = lazy(() => import('@/pages/TrackingPage').then((m) => ({ default: m.TrackingPage })))
const ForgotPasswordPage = lazy(() => import('@/pages/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })))
const QuotePage = lazy(() =>
  env.useMockApi
    ? import('@/pages/QuotePage').then((m) => ({ default: m.QuotePage }))
    : import('@/pages/LiveQuotePage').then((m) => ({ default: m.LiveQuotePage })),
)
const RequestPhotosPage = lazy(() => import('@/pages/RequestPhotosPage').then((m) => ({ default: m.RequestPhotosPage })))
const RequestMeasurementsPage = lazy(() => import('@/pages/RequestMeasurementsPage').then((m) => ({ default: m.RequestMeasurementsPage })))
const RequestUsagePage = lazy(() => import('@/pages/RequestUsagePage').then((m) => ({ default: m.RequestUsagePage })))
const RequestReviewPage = lazy(() => import('@/pages/RequestReviewPage').then((m) => ({ default: m.RequestReviewPage })))
const RequestConfirmationPage = lazy(() => import('@/pages/RequestConfirmationPage').then((m) => ({ default: m.RequestConfirmationPage })))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))
const RequestLayout = lazy(() => import('@/pages/RequestLayout').then((m) => ({ default: m.RequestLayout })))

/** Old `/my-orders/:orderId` links keep working: they land on the one tracking page. */
function RedirectToTracking() {
  const { orderId = '' } = useParams<{ orderId: string }>()
  return <Navigate to={`/track/${orderId}`} replace />
}

export function AppRouter() {
  return (
    <>
      <ScrollManager />

      <Routes>
        <Route element={<SiteLayout />}>
          {/* الصفحات العامة */}
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.about} element={<AboutPage />} />
          <Route path={ROUTES.contact} element={<ContactPage />} />
          <Route path="/help" element={<Navigate to={ROUTES.contact} replace />} />

          {/* صفحات المتجر والطلبات: كل مسار له نسخة واحدة */}
          <Route element={<ShopLayout />}>
            <Route path="/services" element={<ServicesShowcasePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/confirmation/:orderId" element={<OrderConfirmationPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/track/:id" element={<TrackingPage />} />
            </Route>
            <Route path="/quote/:id" element={<QuotePage />} />
            <Route path="/request" element={<RequestLayout />}>
              <Route index element={<Navigate to="photos" replace />} />
              <Route path="photos" element={<RequestPhotosPage />} />
              <Route path="measurements" element={<RequestMeasurementsPage />} />
              <Route path="usage" element={<RequestUsagePage />} />
              <Route path="review" element={<RequestReviewPage />} />
              <Route path="confirmation" element={<RequestConfirmationPage />} />
            </Route>
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* روابط قديمة: تحوَّل إلى النسخة الوحيدة من كل صفحة */}
            <Route path="/library" element={<Navigate to="/products" replace />} />
            <Route path="/services/showcase" element={<Navigate to="/services" replace />} />
            <Route path="/services/new" element={<Navigate to={ROUTES.customRequest} replace />} />
            <Route path="/services/from-image" element={<Navigate to={ROUTES.customRequest} replace />} />
            <Route path="/services/broken-part" element={<Navigate to={ROUTES.customRequest} replace />} />
            <Route path="/my-orders" element={<Navigate to={ROUTES.orders} replace />} />
            <Route path="/my-orders/:orderId" element={<RedirectToTracking />} />
            <Route path="/checkout/:quoteId" element={<Navigate to={ROUTES.orders} replace />} />

            {/* صفحة 404 داخل التخطيط */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>

        {/* صفحات الزوار */}
        <Route element={<GuestRoute />}>
          <Route path={ROUTES.login} element={<Suspense fallback={null}><LoginPage /></Suspense>} />
          <Route path={ROUTES.register} element={<Suspense fallback={null}><RegisterPage /></Suspense>} />
        </Route>
      </Routes>
    </>
  )
}
