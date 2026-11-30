export interface AuthUser {
  id: string
  name: string
  email: string
}

export type OtpMode = 'login' | 'register'

/** What the user submits on the login / register form. */
export type OtpRequest =
  | { mode: 'login'; email: string; password: string }
  | { mode: 'register'; name: string; email: string; password: string }

/** A pending verification: the code was sent, waiting for the user to enter it. */
export interface OtpChallenge {
  mode: OtpMode
  email: string
  name?: string
}

export interface AuthResponse {
  user: AuthUser
  token: string
}

/** Contract implemented by both the HTTP client and the local mock. */
export interface AuthApi {
  requestOtp: (request: OtpRequest) => Promise<OtpChallenge>
  resendOtp: (challenge: OtpChallenge) => Promise<void>
  verifyOtp: (challenge: OtpChallenge, otp: string) => Promise<AuthResponse>
}
