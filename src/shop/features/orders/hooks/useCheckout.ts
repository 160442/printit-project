import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { createOrder } from '@/api/endpoints/orders.api'
import { createPaymentAttempt } from '@/api/endpoints/payments.api'
import { getErrorText } from '@/api/errors'
import { env } from '@/shared/lib/env'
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

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/**
 * One Idempotency-Key per logical checkout: retrying the same cart + address (e.g. after a
 * dropped connection) reuses the key, so the server replays the order instead of duplicating it.
 * A different cart or address gets a fresh key.
 */
const checkoutKeys = new Map<string, string>()

function idempotencyKeyFor(signature: string): string {
  let key = checkoutKeys.get(signature)
  if (!key) {
    key = crypto.randomUUID()
    checkoutKeys.set(signature, key)
  }
  return key
}

interface CheckoutResult {
  orderId: string
  /** False when the order exists but the (test) payment did not go through. */
  paid: boolean
}

/** Real flow (FRONTEND_FULL_FLOW_AR.md §4 + §6): POST /orders, then the mock payment attempt. */
async function placeCatalogOrder(input: CheckoutInput): Promise<CheckoutResult> {
  const { items, remove } = useCartStore.getState()

  // Lines saved by an older (mock) session have made-up ids the server cannot sell.
  const stale = items.filter((line) => !UUID.test(line.variantId ?? ''))
  if (stale.length > 0) {
    stale.forEach((line) => remove(line.variantId ?? line.productId))
    throw new Error('بعض القطع في سلتك قديمة وأُزيلت. أضفها من المكتبة من جديد ثم أكمل الطلب.')
  }

  const body = {
    items: items.map((line) => ({ variantId: line.variantId as string, quantity: line.quantity })),
    shippingAddress: {
      recipientName: input.fullName.trim(),
      phone: input.phone.trim(),
      city: input.city.trim(),
      details: [input.district, input.address, input.notes]
        .map((part) => part?.trim())
        .filter(Boolean)
        .join('، '),
    },
  }

  const order = await createOrder(body, idempotencyKeyFor(JSON.stringify(body)))
  checkoutKeys.delete(JSON.stringify(body))

  // The payment key must differ from the checkout key; one per order keeps retries safe.
  let paid = order.status !== 'PENDING_PAYMENT'
  if (!paid) {
    try {
      await createPaymentAttempt(order.id, `pay-${order.id}`, 'SUCCESS')
      paid = true
    } catch {
      // The order stays PENDING_PAYMENT: the tracking page offers "pay now" / cancel.
    }
  }
  return { orderId: order.id, paid }
}

export function useCheckout() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const clearCart = useCartStore((state) => state.clear)
  const { toast } = useToast()

  return useMutation({
    mutationFn: async (input: CheckoutInput): Promise<CheckoutResult> => {
      if (env.useMockApi) {
        const { data } = await apiClient.post<{ orderId: string }>('/checkout', input)
        return { orderId: data.orderId, paid: true }
      }
      return placeCatalogOrder(input)
    },
    onSuccess: ({ orderId, paid }) => {
      clearCart()
      void queryClient.invalidateQueries({ queryKey: ['orders'] })
      if (paid) {
        toast({ title: 'تم تأكيد طلبك بنجاح', description: `رقم الطلب ${orderId}` })
        navigate(`/confirmation/${orderId}`, { replace: true })
      } else {
        toast({
          title: 'تم إنشاء الطلب',
          description: 'لم تكتمل عملية الدفع. أكملها من صفحة الطلب.',
        })
        navigate(`/track/${orderId}`, { replace: true })
      }
    },
    onError: (error: unknown) => {
      toast({ title: 'تعذّر إتمام الطلب', description: getErrorText(error), variant: 'error' })
    },
  })
}
