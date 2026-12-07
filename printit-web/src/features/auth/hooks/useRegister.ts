import { useState } from 'react'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useAsyncAction } from '@/shared/hooks/useAsyncAction'
import { resolveApiError } from '@/shared/lib/apiError'
import { authApi } from '../api/auth.api'
import type { RegisterInput } from '../types/auth.types'

/** Creates the account; `pendingEmail` is set while waiting for the email code. */
export function useRegister() {
  const { t } = useTranslation()
  const [pendingEmail, setPendingEmail] = useState<string | null>(null)

  const { isLoading, error, run } = useAsyncAction((err) =>
    resolveApiError(err, {
      byStatus: { 409: t.auth.register.emailTaken },
      tooManyRequests: t.errors.tooManyRequests,
      fallback: t.auth.register.genericError,
    }),
  )

  async function register(input: RegisterInput) {
    const user = await run(() => authApi.register(input))
    if (user) setPendingEmail(user.email)
  }

  return {
    register,
    isLoading,
    error,
    pendingEmail,
    cancelVerification: () => setPendingEmail(null),
  }
}
