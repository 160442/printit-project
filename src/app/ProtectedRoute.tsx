
import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuthStore } from '@/features/auth'
import { ROUTES } from '@/shared/lib/routes'

export function ProtectedRoute() {
  const user = useAuthStore((state) => state.user)
  const isInitializing = useAuthStore((state) => state.isInitializing)
  const location = useLocation()

  // انتظار التحقق من جلسة المستخدم
  if (isInitializing) return null

  // إذا لم يكن مسجلاً، نعيده إلى تسجيل الدخول
  if (!user) {
    return (
      <Navigate
        to={ROUTES.login}
        replace
        state={{ from: location }}
      />
    )
  }

  // المستخدم مسجل الدخول، اسمح له بفتح الصفحة
  return <Outlet />
}
