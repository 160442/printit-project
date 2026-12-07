import { AuthLayout, RegisterForm } from '@/features/auth'
import { useTranslation } from '@/shared/hooks/useTranslation'

export function RegisterPage() {
  const { t } = useTranslation()
  const { register } = t.auth

  return (
    <AuthLayout
      panel={{
        headline: register.panelHeadline,
        highlight: register.panelHighlight,
        desc: register.panelDesc,
      }}
      card={{ title: register.cardTitle, desc: register.cardDesc }}
    >
      <RegisterForm />
    </AuthLayout>
  )
}
