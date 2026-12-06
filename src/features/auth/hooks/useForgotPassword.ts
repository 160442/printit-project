import { useMutation } from '@tanstack/react-query'
import { useToast } from '@/shop/shared/components/ui/toast'
import { authApi } from '@/features/auth/api/forgot-password.api'
import type { ForgotPasswordInput } from '@/features/auth/types/forgot-password.types'

export function useForgotPassword() {
  const { toast } = useToast()

  return useMutation({
    mutationFn: (input: ForgotPasswordInput) => authApi.forgotPassword(input),
    onSuccess: () => {
      toast({
        title: 'تم إرسال رابط إعادة التعيين',
        description: 'تحقق من بريدك الإلكتروني',
      })
    },
    onError: (error: Error) => {
      toast({ title: 'تعذّر الإرسال', description: error.message, variant: 'error' })
    },
  })
}
