import type { LoginInput, RegisterInput, User, VerifyInput } from '@/shop/shared/types'

export type { LoginInput, RegisterInput, User, VerifyInput }

export interface AuthResponse {
  user: User
  token: string
}

export interface ForgotPasswordInput {
  email: string
}

export interface ForgotPasswordResponse {
  sent: boolean
}
