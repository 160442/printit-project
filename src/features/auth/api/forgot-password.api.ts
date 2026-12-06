import { apiClient, isMockApi } from '@/shop/shared/lib/axios'
import type {
  AuthResponse,
  ForgotPasswordInput,
  ForgotPasswordResponse,
  LoginInput,
  RegisterInput,
  VerifyInput,
} from '@/features/auth/types/forgot-password.types'

export const authApi = {
  login: async (input: LoginInput): Promise<AuthResponse> =>
    (await apiClient.post<AuthResponse>('/auth/login', input)).data,

  register: async (input: RegisterInput): Promise<AuthResponse> =>
    (await apiClient.post<AuthResponse>('/auth/register', input)).data,

  verify: async (input: VerifyInput): Promise<{ verified: boolean }> =>
    (await apiClient.post<{ verified: boolean }>('/auth/verify', input)).data,

  forgotPassword: async (input: ForgotPasswordInput): Promise<ForgotPasswordResponse> => {
    // The real API has no password-reset endpoint yet; do not pretend an email was sent.
    if (!isMockApi) throw new Error('استعادة كلمة المرور غير متاحة حالياً. تواصل معنا لمساعدتك.')
    return (await apiClient.post<ForgotPasswordResponse>('/auth/forgot-password', input)).data
  },
}
