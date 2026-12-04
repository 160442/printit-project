import { useState } from 'react'
import { useLocation, useNavigate, type Location } from 'react-router'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useAsyncAction } from '@/shared/hooks/useAsyncAction'
import { getApiErrorCode, resolveApiError } from '@/shared/lib/apiError'
import { resetCsrfToken } from '@/shared/lib/axios'
import { ROUTES } from '@/shared/lib/routes'
import { authApi } from '../api/auth.api'
import { useAuthStore } from '../store/auth.store'
import type { LoginInput } from '../types/auth.types'

/**
 * Login. If the email was never verified the server answers EMAIL_NOT_VERIFIED:
 * we send a fresh code and expose `unverifiedEmail` so the form shows the OTP step.
 */
export function useLogin() {
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: Location } | null)?.from
  const { t } = useTranslation()
  const setUser = useAuthStore((state) => state.setUser)
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null)

  const { isLoading, error, run } = useAsyncAction((err) =>
    resolveApiError(err, {
      byStatus: { 401: t.auth.login.invalidCredentials },
      tooManyRequests: t.errors.tooManyRequests,
      fallback: t.auth.login.genericError,
    }),
  )

  function login(input: LoginInput) {
    return run(async () => {
      try {
        const user = await authApi.login(input)
        resetCsrfToken() // the session changed, so the old token is void
        setUser(user)
        navigate(from ?? ROUTES.home, { replace: true })
      } catch (err) {
        if (getApiErrorCode(err) !== 'EMAIL_NOT_VERIFIED') throw err
        await authApi.resendOtp(input.email)
        setUnverifiedEmail(input.email)
      }
    })
  }

  return {
    login,
    isLoading,
    error,
    unverifiedEmail,
    cancelVerification: () => setUnverifiedEmail(null),
  }
}
