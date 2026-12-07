import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { getErrorText } from '@/api/errors'
import { useToast } from '@/shop/shared/components/ui/toast'
import { quoteKeys } from '@/features/quote/api/queryKeys'
import { quoteApi } from '@/features/quote/api/quote.api'
import { useQuoteStore } from '@/features/quote/store/quote.store'
import type { QuoteDraft } from '@/features/quote/types'

export function useSubmitQuote() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const reset = useQuoteStore((state) => state.reset)
  const { toast } = useToast()

  return useMutation({
    mutationFn: (draft: QuoteDraft) => quoteApi.submit(draft),
    onSuccess: (request) => {
      reset()
      void queryClient.invalidateQueries({ queryKey: quoteKeys.requests })
      toast({ title: 'تم إرسال طلبك', description: 'سيصلك عرض السعر خلال 24 ساعة' })
      navigate(`/quote/${request.id}`, { replace: true })
    },
    onError: (error: Error) => {
      toast({ title: 'تعذّر إرسال الطلب', description: getErrorText(error), variant: 'error' })
      // The draft and photos stay in memory while the customer signs in.
      if (error.message === 'سجّل الدخول أولاً ثم أرسل الطلب') navigate('/login', { state: { from: { pathname: '/request/confirmation' } } })
    },
  })
}

export function useQuote(id: string | undefined) {
  return useQuery({
    queryKey: quoteKeys.quote(id),
    queryFn: () => quoteApi.getById(id!),
    enabled: Boolean(id),
  })
}
