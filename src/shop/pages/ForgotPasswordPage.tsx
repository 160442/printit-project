import { Container } from '@/shop/shared/components/layout'
import { ForgotPasswordForm } from '@/shop/features/auth'

export function ForgotPasswordPage() {
  return (
    <div>
      <Container className="py-12 sm:py-20">
        <ForgotPasswordForm />
      </Container>
    </div>
  )
}
