import axios from 'axios'
import { apiClient } from '@/shared/lib/axios'
import type { AuthApi, AuthResponse } from '../types/auth.types'
import { InvalidOtpError } from './auth.errors'

export const authHttp: AuthApi = {
  async requestOtp(request) {
    if (request.mode === 'login') {
      const { email, password } = request
      await apiClient.post('/auth/login/request-otp', { email, password })
      return { mode: 'login', email }
    }

    const { name, email, password } = request
    await apiClient.post('/auth/register/request-otp', { name, email, password })
    return { mode: 'register', email, name }
  },

  async resendOtp({ email, mode }) {
    await apiClient.post('/auth/resend-otp', { email, mode })
  },

  async verifyOtp({ email, name, mode }, otp) {
    try {
      const { data } = await apiClient.post<AuthResponse>('/auth/verify-otp', {
        email,
        name,
        mode,
        otp,
      })
      return data
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 400) {
        throw new InvalidOtpError()
      }
      throw error
    }
  },
}
