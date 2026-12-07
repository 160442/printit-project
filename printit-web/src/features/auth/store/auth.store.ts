import { create } from 'zustand'
import { resetCsrfToken, setUnauthorizedHandler } from '@/shared/lib/axios'
import type { AuthUser } from '../types/auth.types'

interface AuthState {
  user: AuthUser | null
  /** True until the first /auth/me check finishes (avoids a guest-UI flash). */
  isInitializing: boolean
  setUser: (user: AuthUser) => void
  clearUser: () => void
  finishInitializing: () => void
}

/**
 * The session lives in a server cookie, so nothing is persisted here:
 * on startup `useSessionRestore` asks the API who the user is.
 */
/** Not a credential: only remembers that this browser signed in, so guests skip GET /auth/me. */
const SESSION_HINT = 'printit.signed-in'

export function hasSessionHint(): boolean {
  try {
    return localStorage.getItem(SESSION_HINT) === '1'
  } catch {
    return true
  }
}

function setSessionHint(signedIn: boolean) {
  try {
    if (signedIn) localStorage.setItem(SESSION_HINT, '1')
    else localStorage.removeItem(SESSION_HINT)
  } catch {
    // Storage blocked: hasSessionHint() then always asks the server.
  }
}

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  isInitializing: true,
  setUser: (user) => {
    setSessionHint(true)
    set({ user })
  },
  clearUser: () => {
    setSessionHint(false)
    set({ user: null })
  },
  finishInitializing: () => set({ isInitializing: false }),
}))

// Any 401 means the session ended: drop the user (and the token bound to that session).
setUnauthorizedHandler(() => {
  resetCsrfToken()
  useAuthStore.getState().clearUser()
})
