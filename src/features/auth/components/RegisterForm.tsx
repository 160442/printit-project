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
import { createRegisterSchema, type RegisterValues } from '../schemas/auth.schema'
import { OtpForm } from './OtpVerificationForm'

export function RegisterForm() {
  const { t } = useTranslation()
  const schema = useMemo(() => createRegisterSchema(t.auth.validation), [t])
  const flow = useAuthFlow()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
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

  const onSubmit = ({ name, email, password }: RegisterValues) =>
    flow.requestOtp({ mode: 'register', name, email, password })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {flow.error && <Alert variant="error">{flow.error}</Alert>}

      <FormField label={t.auth.fields.name} htmlFor="register-name" error={errors.name?.message}>
        <Input
          id="register-name"
          autoComplete="name"
          placeholder={t.auth.fields.namePlaceholder}
          aria-invalid={Boolean(errors.name)}
          {...register('name')}
        />
      </FormField>

      <FormField label={t.auth.fields.email} htmlFor="register-email" error={errors.email?.message}>
        <Input
          id="register-email"
          type="email"
          dir="ltr"
          autoComplete="email"
          placeholder={t.auth.fields.emailPlaceholder}
          aria-invalid={Boolean(errors.email)}
          {...register('email')}
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label={t.auth.fields.password}
          htmlFor="register-password"
          error={errors.password?.message}
        >
          <PasswordInput
            id="register-password"
            autoComplete="new-password"
            placeholder={t.auth.fields.passwordPlaceholder}
            aria-invalid={Boolean(errors.password)}
            {...register('password')}
          />
        </FormField>

        <FormField
          label={t.auth.fields.confirmPassword}
          htmlFor="register-confirm-password"
          error={errors.confirmPassword?.message}
        >
          <PasswordInput
            id="register-confirm-password"
            autoComplete="new-password"
            placeholder={t.auth.fields.confirmPasswordPlaceholder}
            aria-invalid={Boolean(errors.confirmPassword)}
            {...register('confirmPassword')}
          />
        </FormField>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={flow.isLoading}>
        {flow.isLoading ? t.auth.register.submitting : t.auth.register.submit}
      </Button>

      <p className="pt-2 text-center text-xs text-muted-foreground">
        {t.auth.register.hasAccount}{' '}
        <Link to={ROUTES.login} className="font-bold text-highlight hover:underline">
          {t.auth.register.loginLink}
        </Link>
      </p>
    </form>
  )
}
