import { z } from 'zod'
import type { Dictionary } from '@/shared/i18n/ar'

type ValidationMessages = Dictionary['auth']['validation']

const PASSWORD_MAX_LENGTH = 128
// Same rule as the backend: 8+ chars with upper, lower, digit and a symbol.
const STRONG_PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/
const PHONE_PATTERN = /^\+?[0-9\s-]{7,20}$/

function emailField(v: ValidationMessages) {
  return z.string().trim().min(1, v.emailRequired).max(255).email(v.emailInvalid)
}

function newPasswordField(v: ValidationMessages) {
  return z.string().max(PASSWORD_MAX_LENGTH, v.passwordMax).regex(STRONG_PASSWORD, v.passwordWeak)
}

export function createLoginSchema(v: ValidationMessages) {
  return z.object({
    email: emailField(v),
    password: z.string().min(1, v.passwordRequired),
  })
}

export function createRegisterSchema(v: ValidationMessages) {
  return z
    .object({
      fullName: z.string().trim().min(2, v.nameMin).max(150),
      email: emailField(v),
      phone: z.string().trim().regex(PHONE_PATTERN, v.phoneInvalid),
      password: newPasswordField(v),
      confirmPassword: z.string().min(1, v.confirmRequired),
    })
    .refine((values) => values.password === values.confirmPassword, {
      message: v.passwordMismatch,
      path: ['confirmPassword'],
    })
}

export type LoginValues = z.infer<ReturnType<typeof createLoginSchema>>
export type RegisterValues = z.infer<ReturnType<typeof createRegisterSchema>>