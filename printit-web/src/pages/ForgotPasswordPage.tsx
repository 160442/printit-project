import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router'
import { Container } from '@/shared/components/layout/Container'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { FormField } from '@/shared/components/form/FormField'
import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import { Alert } from '@/shared/components/ui/alert'
import { authApi } from '@/features/auth/api/auth.api'
import { ROUTES } from '@/shared/lib/routes'
import { useTranslation } from '@/shared/hooks/useTranslation'

export function ForgotPasswordPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  const schema = z.object({
    email: z.string().trim().min(1, t.auth.validation.emailRequired).email(t.auth.validation.emailInvalid),
  })

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  })

  async function onSubmit(values: z.infer<typeof schema>) {
    setError(null)
    try {
      await authApi.forgotPassword({ email: values.email })
      navigate(ROUTES.resetPassword, { state: { email: values.email } })
    } catch {
      setError('تعذر إرسال رمز الاستعادة. حاول مجدداً.')
    }
  }

  return (
    <Container className="py-12 sm:py-20">
      <div className="mx-auto max-w-md">
        <AuthCard
          title="نسيت كلمة المرور"
          description="أدخل بريدك الإلكتروني وسنرسل رمز استعادة مكوّناً من 6 أرقام إذا كان الحساب مؤهلاً."
        >
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {error && <Alert variant="error">{error}</Alert>}

            <FormField
              label={t.auth.fields.email}
              htmlFor="forgot-email"
              error={form.formState.errors.email?.message}
            >
              <Input
                id="forgot-email"
                type="email"
                dir="ltr"
                autoComplete="email"
                placeholder="name@example.com"
                {...form.register('email')}
              />
            </FormField>

            <Button
              type="submit"
              size="lg"
              effect="default"
              className="w-full"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? 'جاري الإرسال...' : 'إرسال رمز الاستعادة'}
            </Button>

            <p className="pt-2 text-center text-xs text-muted-foreground">
              تذكرت كلمة المرور؟{' '}
              <Link to={ROUTES.login} className="font-semibold text-primary hover:underline">
                {t.nav.login}
              </Link>
            </p>
          </form>
        </AuthCard>
      </div>
    </Container>
  )
}
