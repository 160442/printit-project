import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router'
import { FormField } from '@/shared/components/form/FormField'
import { PasswordInput } from '@/shared/components/form/PasswordInput'
import { Alert } from '@/shared/components/ui/alert'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { ROUTES } from '@/shared/lib/routes'
import { useRegister } from '../hooks/useRegister'
import { createRegisterSchema, type RegisterValues } from '../schemas/auth.schema'
import { OtpVerificationForm } from './OtpVerificationForm'

export function RegisterForm() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const schema = useMemo(() => createRegisterSchema(t.auth.validation), [t])
  const { register: createAccount, isLoading, error, pendingEmail, cancelVerification } =
    useRegister()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', email: '', phone: '', password: '', confirmPassword: '' },
  })

  if (pendingEmail) {
    return (
      <OtpVerificationForm
        email={pendingEmail}
        // Verification does not start a session: the user logs in next.
        onVerified={() =>
          navigate(ROUTES.login, { replace: true, state: { verifiedEmail: pendingEmail } })
        }
        onBack={cancelVerification}
      />
    )
  }

  const onSubmit = ({ fullName, email, phone, password }: RegisterValues) =>
    createAccount({ fullName, email, phone, password })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {error && <Alert variant="error">{error}</Alert>}

      <FormField label={t.auth.fields.name} htmlFor="register-name" error={errors.fullName?.message}>
        <Input
          id="register-name"
          autoComplete="name"
          placeholder={t.auth.fields.namePlaceholder}
          aria-invalid={Boolean(errors.fullName)}
          {...register('fullName')}
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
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

        <FormField label={t.auth.fields.phone} htmlFor="register-phone" error={errors.phone?.message}>
          <Input
            id="register-phone"
            type="tel"
            dir="ltr"
            autoComplete="tel"
            placeholder={t.auth.fields.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            {...register('phone')}
          />
        </FormField>
      </div>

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

      
        <Button
          type="submit"
          size="lg"
          effect="default"
          className="w-full"
          disabled={isLoading}
        >
          {isLoading ? t.auth.register.submitting : t.auth.register.submit}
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
