import type { Order } from '@/shop/shared/types'

export type PaymentMethod = 'card' | 'transfer' | 'cod'

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  card: 'بطاقة بنكية',
  transfer: 'تحويل بنكي',
  cod: 'الدفع عند الاستلام',
}

const STORAGE_KEY = 'printit-payment-methods'

function readAll(): Record<string, PaymentMethod> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Record<string, PaymentMethod>
  } catch {
    return {}
  }
}

/** The API has no field for the method the customer picked, so it is remembered per order. */
export function rememberPaymentMethod(orderId: string, method: PaymentMethod): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readAll(), [orderId]: method }))
  } catch {
    // Private mode / quota: the order page then falls back to the generic label.
  }
}

export function recallPaymentMethod(orderId: string): PaymentMethod | undefined {
  return readAll()[orderId]
}

/** "مدفوع 45 ل.س" / "الدفع عند الاستلام" / "بانتظار الدفع": what the lists and the tracking page say. */
export function paymentStateLabel(order: Pick<Order, 'paymentState'>): string {
  if (order.paymentState === 'pending') return 'بانتظار الدفع'
  if (order.paymentState === 'on-delivery') return 'الدفع عند الاستلام'
  return 'مدفوع'
}
