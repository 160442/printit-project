import { Navigate, Route, Routes } from 'react-router'
import { ROUTES } from '@/shared/lib/routes'
import { SERVICES_ROUTES } from '@/features/services'
import { HelpPage } from '@/pages/HelpPage'
import { HomePage } from '@/pages/HomePage'
import { LoginPage } from '@/pages/LoginPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { ServiceRequestPage } from '@/pages/ServiceRequestPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { GuestRoute } from './GuestRoute'
import { SiteLayout } from './layout/SiteLayout'
import { ScrollManager } from './ScrollManager'

export function AppRouter() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.help} element={<HelpPage />} />
          <Route path={SERVICES_ROUTES.root} element={<ServicesPage />} />
          <Route
            path={SERVICES_ROUTES.fromImage}
            element={<ServiceRequestPage type="FROM_IMAGE" />}
          />
          <Route
            path={SERVICES_ROUTES.brokenPart}
            element={<ServiceRequestPage type="BROKEN_PART" />}
          />
        </Route>

        <Route element={<GuestRoute />}>
          <Route path={ROUTES.login} element={<LoginPage />} />
          <Route path={ROUTES.register} element={<RegisterPage />} />
        </Route>

        <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
      </Routes>
    </>
  )
}
