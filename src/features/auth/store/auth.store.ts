import { create } from 'zustand'
import { setUnauthorizedHandler } from '@/shared/lib/axios'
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
export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  isInitializing: true,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
  finishInitializing: () => set({ isInitializing: false }),
}))

// Any 401 means the session ended: drop the user.
setUnauthorizedHandler(() => useAuthStore.getState().clearUser())
