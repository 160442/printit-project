import { AuthLayout, LoginForm } from '@/features/auth'
import { useTranslation } from '@/shared/hooks/useTranslation'

export function LoginPage() {
  const { t } = useTranslation()
  const { login } = t.auth

  return (
    <AuthLayout
      panel={{
        headline: login.panelHeadline,
        highlight: login.panelHighlight,
        desc: login.panelDesc,
      }}
      card={{ title: login.cardTitle, desc: login.cardDesc }}
    >
      <LoginForm />
    </AuthLayout>
  )
}
