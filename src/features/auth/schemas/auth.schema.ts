import { z } from 'zod'
import type { Dictionary } from '@/shared/i18n/ar'

type ValidationMessages = Dictionary['auth']['validation']

const PASSWORD_MIN_LENGTH = 6

function emailField(v: ValidationMessages) {
  return z.string().trim().min(1, v.emailRequired).email(v.emailInvalid)
}

export function createLoginSchema(v: ValidationMessages) {
  return z.object({
    email: emailField(v),
    password: z.string().min(PASSWORD_MIN_LENGTH, v.passwordMin),
  })
}

export function createRegisterSchema(v: ValidationMessages) {
  return z
    .object({
      name: z.string().trim().min(2, v.nameMin),
      email: emailField(v),
      password: z.string().min(PASSWORD_MIN_LENGTH, v.passwordMin),
      confirmPassword: z.string().min(1, v.confirmRequired),
    })
    .refine((values) => values.password === values.confirmPassword, {
      message: v.passwordMismatch,
      path: ['confirmPassword'],
    })
}

export type LoginValues = z.infer<ReturnType<typeof createLoginSchema>>
export type RegisterValues = z.infer<ReturnType<typeof createRegisterSchema>>
