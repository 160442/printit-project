import { useEffect } from 'react'
import { authApi } from '../api/auth.api'
import { useAuthStore } from '../store/auth.store'

/** On app start, restores the signed-in user from the server session. */
export function useSessionRestore() {
  useEffect(() => {
    const { setUser, clearUser, finishInitializing } = useAuthStore.getState()

    authApi
      .getMe()
      .then(setUser)
      .catch(clearUser)
      .finally(finishInitializing)
  }, [])
}
