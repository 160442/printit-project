import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { apiClient } from '@/shop/shared/lib/axios'
import { useToast } from '@/shop/shared/components/ui/toast'
import { useCartStore } from '@/shop/features/cart/store/cart.store'

export type PaymentMethod = 'card' | 'transfer' | 'cod'

/**
 * Card details (number, expiry, CVV) are collected for validation only and are
 * never part of this payload: the real card is handled by the payment provider.
 */
export interface CheckoutInput {
  fullName: string
  phone: string
  city: string
  district: string
  address: string
  notes?: string
  paymentMethod: PaymentMethod
}

export function useCheckout() {
  const navigate = useNavigate()
  const clearCart = useCartStore((state) => state.clear)
  const { toast } = useToast()

  return useMutation({
    mutationFn: async (input: CheckoutInput) => {
      const { data } = await apiClient.post<{ orderId: string }>('/checkout', input)
      return data
    },
    onSuccess: ({ orderId }) => {
      clearCart()
      toast({ title: 'تم تأكيد طلبك بنجاح', description: `رقم الطلب ${orderId}` })
      navigate(`/confirmation/${orderId}`, { replace: true })
    },
    onError: (error: Error) => {
      toast({ title: 'تعذّر إتمام الدفع', description: error.message, variant: 'error' })
    },
  })
}
