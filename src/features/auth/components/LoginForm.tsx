import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router'
import { ROUTES } from '@/shared/lib/routes'
import { FormField } from '@/shared/components/form/FormField'
import { PasswordInput } from '@/shared/components/form/PasswordInput'
import { Alert } from '@/shared/components/ui/alert'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useAuthFlow } from '../hooks/useAuthFlow'
import { createLoginSchema, type LoginValues } from '../schemas/auth.schema'
import { OtpForm } from './OtpVerificationForm'

export function LoginForm() {
  const { t } = useTranslation()
  const schema = useMemo(() => createLoginSchema(t.auth.validation), [t])
  const flow = useAuthFlow()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  })

  if (flow.challenge) {
    return (
      <OtpForm
        email={flow.challenge.email}
        isLoading={flow.isLoading}
        error={flow.error}
        onVerify={flow.verifyOtp}
        onResend={flow.resendOtp}
        onBack={flow.cancelChallenge}
        onClearError={flow.clearError}
      />
    )
  }

  return (
    <form
      onSubmit={handleSubmit((values) => flow.requestOtp({ mode: 'login', ...values }))}
      className="space-y-4"
      noValidate
    >
      {flow.error && <Alert variant="error">{flow.error}</Alert>}

      <FormField label={t.auth.fields.email} htmlFor="login-email" error={errors.email?.message}>
        <Input
          id="login-email"
          type="email"
          dir="ltr"
          autoComplete="email"
          placeholder={t.auth.fields.emailPlaceholder}
          aria-invalid={Boolean(errors.email)}
          {...register('email')}
        />
      </FormField>

      <FormField
        label={t.auth.fields.password}
        htmlFor="login-password"
        error={errors.password?.message}
      >
        <PasswordInput
          id="login-password"
          autoComplete="current-password"
          placeholder="••••••••"
          aria-invalid={Boolean(errors.password)}
          {...register('password')}
        />
      </FormField>

      <Button type="submit" size="lg" className="w-full" disabled={flow.isLoading}>
        {flow.isLoading ? t.auth.login.submitting : t.auth.login.submit}
      </Button>

      <p className="pt-2 text-center text-xs text-muted-foreground">
        {t.auth.login.noAccount}{' '}
        <Link to={ROUTES.register} className="font-bold text-highlight hover:underline">
          {t.auth.login.createAccountLink}
        </Link>
      </p>
    </form>
  )
}
