import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuthStore } from '@/features/auth'
import { env } from '@/shared/lib/env'

/** Prevents private order data from being requested or rendered for signed-out visitors. */
export function ProtectedRoute() {
  const user = useAuthStore((state) => state.user)
  const isInitializing = useAuthStore((state) => state.isInitializing)
  const location = useLocation()

  // Keep the existing demo/mock experience unchanged.
  if (env.useMockApi) return <Outlet />
  if (isInitializing) return null
  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />
}
