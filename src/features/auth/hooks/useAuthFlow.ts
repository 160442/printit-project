import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ROUTES } from '@/shared/lib/routes'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { getApiErrorMessage } from '@/shared/lib/apiError'
import { useAuthStore } from '../store/auth.store'
import { authApi } from '../api/auth.api'
import { InvalidOtpError } from '../api/auth.errors'
import type { OtpChallenge, OtpRequest } from '../types/auth.types'

/**
 * Shared login / register flow:
 * 1. `requestOtp` sends the code and stores the pending `challenge`.
 * 2. `verifyOtp` checks the code, signs the user in and goes home.
 */
export function useAuthFlow() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const setAuth = useAuthStore((state) => state.setAuth)

  const [challenge, setChallenge] = useState<OtpChallenge | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  /** Runs an API call with loading + error handling. Returns undefined on failure. */
  async function run<T>(action: () => Promise<T>, fallbackError: string) {
    setError(null)
    setIsLoading(true)
    try {
      return await action()
    } catch (err) {
      setError(
        err instanceof InvalidOtpError
          ? t.auth.otp.invalid
          : getApiErrorMessage(err, fallbackError),
      )
      return undefined
    } finally {
      setIsLoading(false)
    }
  }

  async function requestOtp(request: OtpRequest) {
    const fallback =
      request.mode === 'login'
        ? t.auth.login.genericError
        : t.auth.register.genericError
    const pending = await run(() => authApi.requestOtp(request), fallback)
    if (pending) setChallenge(pending)
  }

  async function verifyOtp(otp: string) {
    if (!challenge) return
    const response = await run(
      () => authApi.verifyOtp(challenge, otp),
      t.auth.otp.genericError,
    )
    if (response) {
      setAuth(response.user, response.token)
      navigate(ROUTES.home, { replace: true })
    }
  }

  async function resendOtp() {
    if (!challenge) return false
    const sent = await run(async () => {
      await authApi.resendOtp(challenge)
      return true
    }, t.auth.otp.genericError)
    return sent === true
  }

  function cancelChallenge() {
    setChallenge(null)
    setError(null)
  }

  return {
    challenge,
    isLoading,
    error,
    clearError: () => setError(null),
    requestOtp,
    verifyOtp,
    resendOtp,
    cancelChallenge,
  }
}
