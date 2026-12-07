import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useLocation, useNavigate } from 'react-router'
import { Container } from '@/shared/components/layout/Container'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { FormField } from '@/shared/components/form/FormField'
import { PasswordInput } from '@/shared/components/form/PasswordInput'
import { OtpInput } from '@/features/auth/components/OtpInput'
import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import { Alert } from '@/shared/components/ui/alert'
import { authApi } from '@/features/auth/api/auth.api'
import { createResetPasswordSchema, type ResetPasswordValues } from '@/features/auth/schemas/auth.schema'
import { getApiErrorCode } from '@/shared/lib/apiError'
import { useCountdown } from '@/shared/hooks/useCountdown'
import { ROUTES } from '@/shared/lib/routes'
import { useTranslation } from '@/shared/hooks/useTranslation'

export function ResetPasswordPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const initialEmail = (location.state as { email?: string } | null)?.email ?? ''

  const [email, setEmail] = useState(initialEmail)
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(
    initialEmail ? 'إذا كان البريد مرتبطاً بحساب مؤهل، سيتم إرسال رمز استعادة كلمة المرور إليه.' : null,
  )
  const [isResending, setIsResending] = useState(false)
  const { remaining: cooldown, restart: restartCooldown } = useCountdown(initialEmail ? 60 : 0)

  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(createResetPasswordSchema(t.auth.validation)),
    defaultValues: {
      otp: '',
      newPassword: '',
      confirmPassword: '',
    },
  })

  async function onSubmit(values: ResetPasswordValues) {
    setError(null)
    if (!email.trim()) {
      setError(t.auth.validation.emailRequired)
      return
    }
    try {
      await authApi.resetPassword({
        email: email.trim(),
        otp: values.otp.trim(),
        newPassword: values.newPassword,
      })
      navigate(ROUTES.login, { replace: true })
    } catch (err) {
      const code = getApiErrorCode(err)
      if (code === 'INVALID_OR_EXPIRED_OTP') {
        setError('رمز التحقق غير صحيح أو منتهي الصلاحية.')
      } else if (code === 'RATE_LIMIT_EXCEEDED') {
        setError('محاولات كثيرة. انتظر قليلاً وحاول مجدداً.')
      } else {
        setError('تعذر إعادة تعيين كلمة المرور.')
      }
    }
  }

  async function handleResend() {
    if (!email.trim() || cooldown > 0 || isResending) return
    setIsResending(true)
    setError(null)
    try {
      await authApi.forgotPassword({ email: email.trim() })
      setInfo('إذا كان البريد مرتبطاً بحساب مؤهل، سيتم إرسال رمز استعادة كلمة المرور إليه.')
      restartCooldown()
    } catch {
      setError('تعذر إعادة إرسال الرمز.')
    } finally {
      setIsResending(false)
    }
  }

  return (
    <Container className="py-12 sm:py-20">
      <div className="mx-auto max-w-md">
        <AuthCard
          title="إعادة تعيين كلمة المرور"
          description="أدخل رمز التحقق المرسل إلى بريدك الإلكتروني وكلمة المرور الجديدة."
        >
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {info && <Alert variant="success">{info}</Alert>}
            {error && <Alert variant="error">{error}</Alert>}

            <FormField label={t.auth.fields.email} htmlFor="reset-email">
              <Input
                id="reset-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
              />
            </FormField>

            <FormField
              label="رمز التحقق (OTP)"
              htmlFor="reset-otp"
              error={form.formState.errors.otp?.message}
            >
              <Controller
                control={form.control}
                name="otp"
                render={({ field }) => (
                  <OtpInput
                    label="رمز التحقق (OTP)"
                    value={Array.from({ length: 6 }, (_, i) => field.value[i] ?? '')}
                    onChange={(digits) => field.onChange(digits.join(''))}
                  />
                )}
              />
            </FormField>

            <FormField
              label="كلمة المرور الجديدة"
              htmlFor="reset-newPassword"
              error={form.formState.errors.newPassword?.message}
            >
              <PasswordInput
                id="reset-newPassword"
                autoComplete="new-password"
                placeholder="••••••••"
                {...form.register('newPassword')}
              />
            </FormField>

            <FormField
              label="تأكيد كلمة المرور الجديدة"
              htmlFor="reset-confirmPassword"
              error={form.formState.errors.confirmPassword?.message}
            >
              <PasswordInput
                id="reset-confirmPassword"
                autoComplete="new-password"
                placeholder="••••••••"
                {...form.register('confirmPassword')}
              />
            </FormField>

            <Button
              type="submit"
              size="lg"
              effect="default"
              className="w-full"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? 'جاري التحديث...' : 'تعيين كلمة المرور'}
            </Button>

            <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
              <button
                type="button"
                onClick={handleResend}
                disabled={cooldown > 0 || isResending}
                className="font-semibold text-primary hover:underline disabled:opacity-50"
              >
                {cooldown > 0 ? `إعادة الإرسال بعد ${cooldown}ث` : 'إعادة إرسال الرمز'}
              </button>

              <Link to={ROUTES.login} className="font-semibold text-primary hover:underline">
                {t.nav.login}
              </Link>
            </div>
          </form>
        </AuthCard>
      </div>
    </Container>
  )
}
