import { useEffect } from 'react'
import { env } from '@/shared/lib/env'
import { authApi } from '../api/auth.api'
import { hasSessionHint, useAuthStore } from '../store/auth.store'
import type { AuthUser } from '../types/auth.types'

/** Shared by both runs of the effect (StrictMode), so /auth/me is requested once. */
let restoring: Promise<AuthUser> | null = null

/** On app start, restores the signed-in user from the server session. */
export function useSessionRestore() {
  useEffect(() => {
    const { setUser, clearUser, finishInitializing } = useAuthStore.getState()

    // A visitor who never signed in has no session to restore.
    if (!env.useMockApi && !hasSessionHint()) {
      finishInitializing()
      return
    }

    restoring ??= authApi.getMe()
    restoring
      .then(setUser)
      // A 401 clears the user through the HTTP client; a network error keeps the hint for next time.
      .catch(() => {
        if (env.useMockApi) clearUser()
      })
      .finally(finishInitializing)
  }, [])
}
