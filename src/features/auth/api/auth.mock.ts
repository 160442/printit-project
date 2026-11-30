import { delay } from '@/shared/lib/delay'
import type { AuthApi } from '../types/auth.types'
import { InvalidOtpError } from './auth.errors'

export const MOCK_OTP_CODE = '11111'

/** Local stand-in for the backend, used while VITE_USE_MOCK_API is true. */
export const authMock: AuthApi = {
  async requestOtp(request) {
    await delay()
    return {
      mode: request.mode,
      email: request.email,
      name: request.mode === 'register' ? request.name : undefined,
    }
  },

  async resendOtp() {
    await delay()
  },

  async verifyOtp({ email, name }, otp) {
    await delay()
    if (otp !== MOCK_OTP_CODE) {
      throw new InvalidOtpError()
    }
    return {
      user: {
        id: crypto.randomUUID(),
        name: name ?? email.split('@')[0],
        email,
      },
      token: crypto.randomUUID(),
    }
  },
}
