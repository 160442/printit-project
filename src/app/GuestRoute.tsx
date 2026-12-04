import { Navigate, Outlet, useLocation, type Location } from 'react-router'
import { useAuthStore } from '@/features/auth'
import { ROUTES } from '@/shared/lib/routes'

/** Login / register are only for signed-out users. */
export function GuestRoute() {
  const user = useAuthStore((state) => state.user)
  const isInitializing = useAuthStore((state) => state.isInitializing)
  const from = (useLocation().state as { from?: Location } | null)?.from

  if (isInitializing) return null
  return user ? <Navigate to={from ?? ROUTES.home} replace /> : <Outlet />
}
