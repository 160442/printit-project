import { apiClient } from '@/shop/shared/lib/axios'
import type {
  AuthResponse,
  ForgotPasswordInput,
  ForgotPasswordResponse,
  LoginInput,
  RegisterInput,
  VerifyInput,
} from '../types'

export const authApi = {
  login: async (input: LoginInput): Promise<AuthResponse> =>
    (await apiClient.post<AuthResponse>('/auth/login', input)).data,

  register: async (input: RegisterInput): Promise<AuthResponse> =>
    (await apiClient.post<AuthResponse>('/auth/register', input)).data,

  verify: async (input: VerifyInput): Promise<{ verified: boolean }> =>
    (await apiClient.post<{ verified: boolean }>('/auth/verify', input)).data,

  forgotPassword: async (input: ForgotPasswordInput): Promise<ForgotPasswordResponse> =>
    (await apiClient.post<ForgotPasswordResponse>('/auth/forgot-password', input)).data,
}
