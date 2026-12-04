import { lazy, Suspense } from 'react'

import { Navigate, Route, Routes } from 'react-router'
import { ROUTES } from '@/shared/lib/routes'
import { CHECKOUT_ROUTES } from '@/features/checkout/routes'
import { ORDERS_ROUTES } from '@/features/orders/routes'
import { SERVICES_ROUTES } from '@/features/services/routes'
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
const HelpPage = lazy(() => import('@/pages/HelpPage').then((m) => ({ default: m.HelpPage })))
const LoginPage = lazy(() => import('@/pages/LoginPage').then((m) => ({ default: m.LoginPage })))
const RegisterPage = lazy(() => import('@/pages/RegisterPage').then((m) => ({ default: m.RegisterPage })))
const ProductsPage = lazy(() => import('@/shop/pages/ProductsPage').then((m) => ({ default: m.ProductsPage })))
const ProductDetailsPage = lazy(() => import('@/shop/pages/ProductDetailsPage').then((m) => ({ default: m.ProductDetailsPage })))
const CartPage = lazy(() => import('@/shop/pages/CartPage').then((m) => ({ default: m.CartPage })))
const CheckoutPage = lazy(() => import('@/shop/pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })))
const OrderConfirmationPage = lazy(() => import('@/shop/pages/OrderConfirmationPage').then((m) => ({ default: m.OrderConfirmationPage })))
const OrdersPage = lazy(() => import('@/shop/pages/OrdersPage').then((m) => ({ default: m.OrdersPage })))
const TrackingPage = lazy(() => import('@/shop/pages/TrackingPage').then((m) => ({ default: m.TrackingPage })))
const ForgotPasswordPage = lazy(() => import('@/shop/pages/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })))
const ServicesPage = lazy(() => import('@/shop/pages/ServicesPage').then((m) => ({ default: m.ServicesPage })))
const QuotePage = lazy(() =>
  env.useMockApi
    ? import('@/shop/pages/QuotePage').then((m) => ({ default: m.QuotePage }))
    : import('@/shop/pages/LiveQuotePage').then((m) => ({ default: m.LiveQuotePage })),
)
const RequestPhotosPage = lazy(() => import('@/shop/pages/RequestPhotosPage').then((m) => ({ default: m.RequestPhotosPage })))
const RequestMeasurementsPage = lazy(() => import('@/shop/pages/RequestMeasurementsPage').then((m) => ({ default: m.RequestMeasurementsPage })))
const RequestUsagePage = lazy(() => import('@/shop/pages/RequestUsagePage').then((m) => ({ default: m.RequestUsagePage })))
const RequestReviewPage = lazy(() => import('@/shop/pages/RequestReviewPage').then((m) => ({ default: m.RequestReviewPage })))
const RequestConfirmationPage = lazy(() => import('@/shop/pages/RequestConfirmationPage').then((m) => ({ default: m.RequestConfirmationPage })))
const NotFoundPage = lazy(() => import('@/shop/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))
const RequestLayout = lazy(() => import('@/shop/pages/RequestLayout').then((m) => ({ default: m.RequestLayout })))

// Services, custom order flow, checkout and "طلباتي" screens (feat/services).
const ServicesShowcasePage = lazy(() => import('@/pages/services-showcase-page').then((m) => ({ default: m.ServicesShowcasePage })))
const NewOrderPage = lazy(() => import('@/pages/services-page').then((m) => ({ default: m.ServicesPage })))
const OrderFlowPage = lazy(() => import('@/pages/order-flow-page').then((m) => ({ default: m.OrderFlowPage })))
const QuoteCheckoutPage = lazy(() => import('@/pages/checkout-page').then((m) => ({ default: m.CheckoutPage })))
const MyOrdersPage = lazy(() => import('@/pages/orders-page').then((m) => ({ default: m.OrdersPage })))
const OrderTrackingPage = lazy(() => import('@/pages/order-tracking-page').then((m) => ({ default: m.OrderTrackingPage })))

export function AppRouter() {
  return (
    <>
      <ScrollManager />

      <Routes>
        {/* الصفحات العامة */}
        <Route element={<SiteLayout />}>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.help} element={<HelpPage />} />
          <Route path={ROUTES.about} element={<AboutPage />} />
          <Route path={ROUTES.contact} element={<ContactPage />} />
        </Route>

        {/* صفحات المتجر والطلبات */}
        <Route element={<SiteLayout />}>
          <Route element={<ShopLayout />}>
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailsPage />} />
            <Route path="/library" element={<Navigate to="/products" replace />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/confirmation/:orderId" element={<OrderConfirmationPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/track/:id" element={<TrackingPage />} />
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
          </Route>

          {/* خدمات الطلب المخصص، الدفع، طلباتي، التتبع: نفس الخلفية والهيدر والفوتر، وتصميمها كما هو */}
          <Route element={<ShopLayout flow />}>
            <Route path={SERVICES_ROUTES.root} element={<ServicesShowcasePage />} />
            <Route path={SERVICES_ROUTES.newOrder} element={<NewOrderPage />} />
            <Route path={SERVICES_ROUTES.fromImage} element={<OrderFlowPage type="FROM_IMAGE" />} />
            <Route path={SERVICES_ROUTES.brokenPart} element={<OrderFlowPage type="BROKEN_PART" />} />

            {/* تحتاج جلسة تسجيل دخول لأنها تتصل بالـ API */}
            <Route element={<ProtectedRoute />}>
              <Route path={`${CHECKOUT_ROUTES.root}/:quoteId`} element={<QuoteCheckoutPage />} />
              <Route path={ORDERS_ROUTES.root} element={<MyOrdersPage />} />
              <Route path={`${ORDERS_ROUTES.root}/:orderId`} element={<OrderTrackingPage />} />
            </Route>
          </Route>
        </Route>

        {/* صفحات الزوار */}
        <Route element={<GuestRoute />}>
          <Route path={ROUTES.login} element={<Suspense fallback={null}><LoginPage /></Suspense>} />
          <Route path={ROUTES.register} element={<Suspense fallback={null}><RegisterPage /></Suspense>} />
        </Route>

        {/* الصفحات المحمية */}
        <Route element={<ProtectedRoute />}>
          {/*  هنا مسارات الصفحات التي تتطلب تسجيل الدخول */}
        </Route>

        {/* صفحة 404 */}
        <Route element={<SiteLayout />}>
          <Route element={<ShopLayout />}>
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Routes>
    </>
  )
}