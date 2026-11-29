import { Navigate, Outlet } from 'react-router'
import { useAuthStore } from '@/features/auth'
import { ROUTES } from '@/shared/lib/routes'

/** Login / register are only for signed-out users. */
export function GuestRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  return isAuthenticated ? <Navigate to={ROUTES.home} replace /> : <Outlet />
}
