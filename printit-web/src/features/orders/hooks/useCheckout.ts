import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { createOrder } from '@/api/endpoints/orders.api'
import { env } from '@/shared/lib/env'
import { apiClient } from '@/shop/shared/lib/axios'
import { useToast } from '@/shop/shared/components/ui/toast'
import { useCartStore } from '@/features/cart/store/cart.store'
import { orderKeys } from '@/features/orders/api/queryKeys'
import { formatOrderNumber } from '@/features/orders/lib/orderNumber'
import { rememberPaymentMethod, type PaymentMethod } from '@/features/orders/lib/payment'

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
  /** False while the newly created order is still awaiting an explicit payment action. */
  paid: boolean
}

/** Creates the order only. Payment must be completed explicitly from the tracking page. */
async function placeCatalogOrder(input: CheckoutInput): Promise<CheckoutResult> {
  // The current API contract accepts no payment-method field and exposes only a mock
  // card-payment attempt. Never create an order and silently treat transfer/COD as card.
  if (input.paymentMethod !== 'card') {
    throw new Error('طريقة الدفع المختارة غير مدعومة من الخادم حالياً. يمكنك المتابعة بالبطاقة البنكية فقط إلى أن يضيف الخادم دعم التحويل والدفع عند الاستلام.')
  }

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
  rememberPaymentMethod(order.id, input.paymentMethod)

  // Never mark an order paid by silently submitting a mock SUCCESS payment.
  // The customer can explicitly start the test payment from the tracking page.
  return { orderId: order.id, paid: order.status !== 'PENDING_PAYMENT' }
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
        rememberPaymentMethod(data.orderId, input.paymentMethod)
        return { orderId: data.orderId, paid: true }
      }
      return placeCatalogOrder(input)
    },
    onSuccess: ({ orderId, paid }) => {
      clearCart()
      void queryClient.invalidateQueries({ queryKey: orderKeys.all })
      if (paid) {
        toast({ title: 'تم تأكيد طلبك بنجاح', description: `رقم الطلب ${formatOrderNumber(orderId)}` })
        navigate(`/confirmation/${orderId}`, { replace: true })
      } else {
        toast({
          title: 'تم إنشاء الطلب',
          description: 'طلبك بانتظار الدفع. اضغط «ادفع الآن» من صفحة الطلب.',
        })
        navigate(`/track/${orderId}`, { replace: true })
      }
    },
    // The failure is shown inside the checkout form (Alert + retry button), next to the fields.
  })
}
