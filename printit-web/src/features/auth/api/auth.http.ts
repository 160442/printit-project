import { apiClient } from '@/shared/lib/axios'
import type { AuthApi, AuthUser } from '../types/auth.types'

/** Auth endpoints answer `{ user }`; accept a bare user object too. */
type UserPayload = AuthUser | { user: AuthUser }

function extractUser(payload: UserPayload): AuthUser {
  return 'user' in payload ? payload.user : payload
}

export const authHttp: AuthApi = {
  async register(input) {
    // The backend rejects unknown fields, so send exactly the DTO.
    const { fullName, email, phone, password } = input
    const { data } = await apiClient.post<UserPayload>('/auth/register', {
      fullName,
      email,
      phone,
      password,
    })
    return extractUser(data)
  },

  async verifyEmail(email, otp) {
    await apiClient.post('/auth/verify-otp', { email, otp })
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

  async updateMe(input) {
    const { data } = await apiClient.patch<UserPayload>('/auth/me', input)
    return extractUser(data)
  },

  async changePassword(input) {
    const { data } = await apiClient.post<{ message: string }>('/auth/change-password', input)
    return data
  },

  async forgotPassword(input) {
    const { data } = await apiClient.post<{ message: string }>('/auth/forgot-password', input)
    return data
  },

  async resetPassword(input) {
    const { data } = await apiClient.post<{ message: string }>('/auth/reset-password', input)
    return data
  },
}