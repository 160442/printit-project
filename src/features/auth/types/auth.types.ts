export interface AuthUser {
  id: string
  fullName: string
  email: string
  phone: string
  role: 'CUSTOMER' | 'ADMIN'
  isVerified: boolean
  createdAt: string
}

export interface LoginInput {
  email: string
  password: string
}

export interface RegisterInput {
  fullName: string
  email: string
  phone: string
  password: string
}

/** Contract implemented by both the HTTP client and the local mock. */
export interface AuthApi {
  /** Creates an unverified account and emails a 6-digit code. No session yet. */
  register: (input: RegisterInput) => Promise<AuthUser>
  verifyEmail: (email: string, otp: string) => Promise<void>
  resendOtp: (email: string) => Promise<void>
  /** Starts the session (cookie). Fails with 403 EMAIL_NOT_VERIFIED if needed. */
  login: (input: LoginInput) => Promise<AuthUser>
  logout: () => Promise<void>
  /** Current session user; 401 when signed out. */
  getMe: () => Promise<AuthUser>
}
