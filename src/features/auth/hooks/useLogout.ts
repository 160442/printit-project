import { resetCsrfToken } from '@/shared/lib/axios'
import { authApi } from '../api/auth.api'
import { useAuthStore } from '../store/auth.store'

export function useLogout() {
  const clearUser = useAuthStore((state) => state.clearUser)

  return async function logout() {
    try {
      await authApi.logout()
    } finally {
      // Even if the request failed, forget the local session.
      resetCsrfToken()
      clearUser()
    }
  }
}
