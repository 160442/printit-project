import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useLocation } from 'react-router'
import { FormField } from '@/shared/components/form/FormField'
import { PasswordInput } from '@/shared/components/form/PasswordInput'
import { Alert } from '@/shared/components/ui/alert'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { ROUTES } from '@/shared/lib/routes'
import { useLogin } from '../hooks/useLogin'
import { createLoginSchema, type LoginValues } from '../schemas/auth.schema'
import { OtpVerificationForm } from './OtpVerificationForm'

/** Set by the register page after the email was verified. */
interface LoginLocationState {
  verifiedEmail?: string
}

export function LoginForm() {
  const { t } = useTranslation()
  const location = useLocation()
  const verifiedFromRegister = (location.state as LoginLocationState | null)?.verifiedEmail

  const schema = useMemo(() => createLoginSchema(t.auth.validation), [t])
  const { login, isLoading, error, unverifiedEmail, cancelVerification } = useLogin()
  const [justVerified, setJustVerified] = useState(Boolean(verifiedFromRegister))

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: verifiedFromRegister ?? '', password: '' },
  })

  if (unverifiedEmail) {
    return (
      <OtpVerificationForm
        email={unverifiedEmail}
        onVerified={() => {
          cancelVerification()
          setJustVerified(true)
        }}
        onBack={cancelVerification}
      />
    )
  }

  return (
    <form onSubmit={handleSubmit(login)} className="space-y-4" noValidate>
      {justVerified && !error && <Alert variant="success">{t.auth.login.verifiedNotice}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}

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

      <div className="flex justify-end">
        <Link
          to={ROUTES.forgotPassword}
          className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
        >
          نسيت كلمة المرور؟
        </Link>
      </div>

      
<Button
  type="submit"
  size="lg"
  effect="default"
  className="w-full"
  disabled={isLoading}
>
  {isLoading ? t.auth.login.submitting : t.auth.login.submit}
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
