import { useTranslation } from '@/shared/hooks/useTranslation'
import { useAsyncAction } from '@/shared/hooks/useAsyncAction'
import { resolveApiError } from '@/shared/lib/apiError'
import { authApi } from '../api/auth.api'

/** Verify the 6-digit email code, or ask for a new one. Both resolve to success. */
export function useVerifyEmail(email: string) {
  const { t } = useTranslation()
  const { otp } = t.auth

  const { isLoading, error, run, clearError } = useAsyncAction((err) =>
    resolveApiError(err, {
      byStatus: { 400: otp.invalid, 409: otp.alreadyVerified },
      tooManyRequests: t.errors.tooManyRequests,
      fallback: otp.genericError,
    }),
  )

  async function verify(code: string) {
    const done = await run(async () => {
      await authApi.verifyEmail(email, code)
      return true
    })
    return done === true
  }

  async function resend() {
    const done = await run(async () => {
      await authApi.resendOtp(email)
      return true
    })
    return done === true
  }

  return { isLoading, error, clearError, verify, resend }
}
