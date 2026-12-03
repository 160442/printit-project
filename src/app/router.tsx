
import { Navigate, Route, Routes } from 'react-router'
import { ROUTES } from '@/shared/lib/routes'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { HelpPage } from '@/pages/HelpPage'
import { HomePage } from '@/pages/HomePage'
import { LoginPage } from '@/pages/LoginPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { GuestRoute } from './GuestRoute'
import { ProtectedRoute } from './ProtectedRoute'
import { SiteLayout } from './layout/SiteLayout'
import { ScrollManager } from './ScrollManager'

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

        {/* صفحات الزوار */}
        <Route element={<GuestRoute />}>
          <Route path={ROUTES.login} element={<LoginPage />} />
          <Route path={ROUTES.register} element={<RegisterPage />} />
        </Route>

        {/* الصفحات المحمية */}
        <Route element={<ProtectedRoute />}>
          {/*  هنا مسارات الصفحات التي تتطلب تسجيل الدخول */}
        </Route>

        {/* أي رابط غير موجود */}
        <Route
          path="*"
          element={<Navigate to={ROUTES.home} replace />}
        />
      </Routes>
    </>
  )
}