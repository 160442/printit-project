import { AxiosError, type AxiosResponse } from 'axios'
import { delay } from '@/shared/lib/delay'
import type { AuthApi, AuthUser } from '../types/auth.types'

export const MOCK_OTP_CODE = '111111'

const SESSION_KEY = 'printit-mock-session'
const unverifiedEmails = new Set<string>()

/** Same shape as a real failed request, so the app handles both identically. */
function httpError(status: number, code: string) {
  const response = { status, data: { error: { code, message: code } } } as AxiosResponse
  return new AxiosError(code, undefined, undefined, undefined, response)
}

function buildUser(email: string, fullName: string, phone: string): AuthUser {
  return {
    id: crypto.randomUUID(),
    fullName,
    email,
    phone,
    role: 'CUSTOMER',
    isVerified: true,
    createdAt: new Date().toISOString(),
  }
}

function readSession(): AuthUser | null {
  const raw = localStorage.getItem(SESSION_KEY)
  return raw ? (JSON.parse(raw) as AuthUser) : null
}

/** Local stand-in for the backend, used while VITE_USE_MOCK_API is true. */
export const authMock: AuthApi = {
  async register({ email, fullName, phone }) {
    await delay()
    unverifiedEmails.add(email)
    return { ...buildUser(email, fullName, phone), isVerified: false }
  },

  async verifyEmail(email, otp) {
    await delay()
    if (otp !== MOCK_OTP_CODE) throw httpError(400, 'INVALID_OTP')
    unverifiedEmails.delete(email)
  },

  async resendOtp() {
    await delay()
  },

  async login({ email }) {
    await delay()
    if (unverifiedEmails.has(email)) throw httpError(403, 'EMAIL_NOT_VERIFIED')
    const user = buildUser(email, email.split('@')[0], '')
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    return user
  },

  async logout() {
    await delay(150)
    localStorage.removeItem(SESSION_KEY)
  },

  async getMe() {
    const user = readSession()
    if (!user) throw httpError(401, 'UNAUTHORIZED')
    return user
  },

  async updateMe(input) {
    await delay(250)
    const user = readSession()
    if (!user) throw httpError(401, 'UNAUTHORIZED')
    const updated = {
      ...user,
      ...(input.fullName !== undefined ? { fullName: input.fullName } : {}),
      ...(input.phone !== undefined ? { phone: input.phone } : {}),
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(updated))
    return updated
  },

  async changePassword() {
    await delay(300)
    localStorage.removeItem(SESSION_KEY)
    return { message: 'Password changed successfully' }
  },

  async forgotPassword() {
    await delay(300)
    return { message: 'If the account is eligible, a password reset code will be sent.' }
  },

  async resetPassword() {
    await delay(300)
    return { message: 'Password reset successfully' }
  },
}
