import { apiClient } from '@/shared/lib/axios'
import type { AuthApi, AuthUser } from '../types/auth.types'

/** Auth endpoints answer `{ user }`; accept a bare user object too. */
type UserPayload = AuthUser | { user: AuthUser }

function extractUser(payload: UserPayload): AuthUser {
  return 'user' in payload ? payload.user : payload
}

export const authHttp: AuthApi = {
  async register(input) {
    // The backend DTO requires `role`; public sign-ups are always CUSTOMER.
    const { data } = await apiClient.post<UserPayload>('/auth/register', {
      ...input,
      role: 'CUSTOMER',
    })
    return extractUser(data)
  },

  async verifyEmail(email, otp) {
    await apiClient.post('/auth/verify-otp', { email, otpCode: otp })
  },

  async resendOtp(email) {
    await apiClient.post('/auth/resend-otp', { email })
  },

  async login(input) {
    const { data } = await apiClient.post<UserPayload>('/auth/login', input)
    return extractUser(data)
  },

  async logout() {
    await apiClient.post('/auth/logout')
  },

  async getMe() {
    const { data } = await apiClient.get<UserPayload>('/auth/me')
    return extractUser(data)
  },
}