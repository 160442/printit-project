import { Navigate, Route, Routes } from 'react-router'
import { SERVICES_ROUTES } from '@/features/services'
import { ServiceRequestPage } from '@/pages/ServiceRequestPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { SiteLayout } from './layout/SiteLayout'
import { ScrollManager } from './ScrollManager'

export function AppRouter() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<SiteLayout />}>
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

        <Route path="*" element={<Navigate to={SERVICES_ROUTES.root} replace />} />
      </Routes>
    </>
  )
}
