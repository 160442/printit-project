import { z } from 'zod'
import { PHONE_ERROR, isSyrianPhone } from '@/shop/shared/lib/validation'

export const loginSchema = z.object({
  email: z.email('أدخل بريداً إلكترونياً صحيحاً'),
  password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
})

export type LoginFormValues = z.infer<typeof loginSchema>

export const registerSchema = z
  .object({
    name: z.string().min(2, 'أدخل اسمك (حرفان على الأقل)'),
    email: z.email('أدخل بريداً إلكترونياً صحيحاً'),
    phone: z.string().refine(isSyrianPhone, PHONE_ERROR),
    password: z.string().min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل'),
    confirmPassword: z.string().min(1, 'أعد كتابة كلمة المرور'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'كلمتا المرور غير متطابقتين',
    path: ['confirmPassword'],
  })

export type RegisterFormValues = z.infer<typeof registerSchema>

export const verifySchema = z.object({
  code: z.string().regex(/^\d{6}$/, 'أدخل رمز التحقق المكوّن من 6 أرقام'),
})

export type VerifyFormValues = z.infer<typeof verifySchema>

export const forgotPasswordSchema = z.object({
  email: z.email('أدخل بريداً إلكترونياً صحيحاً'),
})

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>
