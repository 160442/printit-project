import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router'
import { useForm } from 'react-hook-form'
import { FormField } from '@/shop/shared/components/form/FormField'
import { Button } from '@/shop/shared/components/ui/button'
import { Spinner } from '@/shop/shared/components/ui/spinner'
import { useForgotPassword } from '@/features/auth/hooks/useForgotPassword'
import { forgotPasswordSchema, type ForgotPasswordFormValues } from '@/features/auth/schemas/forgot-password.schema'
import { AuthCard } from '@/features/auth/components/AuthCard'

export function ForgotPasswordForm() {
  const forgot = useForgotPassword()
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  return (
    <AuthCard
      title="نسيت كلمة المرور؟"
      description="أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين."
      footer={
        <Link to="/login" className="font-semibold text-foreground hover:underline">
          العودة لتسجيل الدخول
        </Link>
      }
    >
      <form onSubmit={form.handleSubmit((values) => forgot.mutate(values))} className="space-y-4" noValidate>
        <FormField
          control={form.control}
          name="email"
          label="البريد الإلكتروني"
          type="email"
          placeholder="name@example.com"
          required
        />
        <Button type="submit" size="lg" className="w-full" disabled={forgot.isPending}>
          {forgot.isPending ? <Spinner label="جاري الإرسال" /> : 'إرسال رابط إعادة التعيين'}
        </Button>
      </form>
    </AuthCard>
  )
}
