import { cancelOrder } from '@/api/endpoints/orders.api'
import { createPaymentAttempt } from '@/api/endpoints/payments.api'
import { apiClient } from '@/shared/lib/axios'
import { trackingFor } from '@/shop/shared/mocks/data'
import { mediaUrl } from '@/features/products/api/products.live'
import { recallOrderImage } from '@/features/orders/lib/orderImage'
import { PAYMENT_METHOD_LABEL, recallPaymentMethod } from '@/features/orders/lib/payment'
import type { Order, OrderStatus } from '@/shop/shared/types'

interface ApiOrder {
  id: string
  source: 'CATALOG' | 'CUSTOM'
  status:
    | 'PENDING_PAYMENT'
    | 'CONFIRMED'
    | 'IN_PROGRESS'
    | 'READY_FOR_DELIVERY'
    | 'SHIPPED'
    | 'DELIVERED'
    | 'CANCELLED'
  items: Array<{
    title: string
    quantity: number
    unitPrice: string
    material?: string | null
    color?: string | null
  }>
  shippingAddress: { recipientName: string; city: string; details: string }
  /** Present when the backend reports the payment itself. */
  paymentStatus?: string | null
  total: string
  createdAt: string
}

const STATUS: Record<ApiOrder['status'], OrderStatus> = {
  PENDING_PAYMENT: 'quote-ready',
  CONFIRMED: 'designing',
  IN_PROGRESS: 'manufacturing',
  READY_FOR_DELIVERY: 'manufacturing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
}

function toOrder(order: ApiOrder): Order {
  const first = order.items[0]
  const pending = order.status === 'PENDING_PAYMENT'
  const date = order.createdAt.slice(0, 10)
  const method = recallPaymentMethod(order.id)
  const apiSaysPaid = order.paymentStatus ? /^(PAID|SUCCESS|SUCCEEDED)$/i.test(order.paymentStatus) : undefined
  const delivered = order.status === 'DELIVERED'
  // Cash on delivery is only really paid once the order is delivered (unless the API says otherwise).
  const paymentState: Order['paymentState'] = pending
    ? 'pending'
    : method === 'cod' && !delivered && apiSaysPaid !== true
      ? 'on-delivery'
      : 'paid'
  return {
    id: order.id,
    kind: order.source === 'CUSTOM' ? 'custom' : 'library',
    partName: first?.title ?? '',
    image: recallOrderImage(order.id),
    sourceLabel: order.source === 'CUSTOM' ? 'طلب مخصص' : 'من المكتبة',
    placedLabel: date,
    createdAt: date,
    status: STATUS[order.status],
    total: Number(order.total),
    items: order.items.map((item) => ({
      name: item.title,
      quantity: item.quantity,
      price: Number(item.unitPrice),
    })),
    specLines: [[first?.color, first?.material].filter(Boolean).join(' · ')].filter(Boolean),
    listSpec: pending ? 'بانتظار الدفع' : undefined,
    customerName: order.shippingAddress.recipientName,
    address: `${order.shippingAddress.city}، ${order.shippingAddress.details}`,
    paymentMethod: method ? PAYMENT_METHOD_LABEL[method] : pending ? 'بانتظار الدفع' : 'غير محددة',
    paymentState,
    awaitingPayment: pending,
  }
}

/**
 * The orders API sends no picture, so when none was remembered at checkout (an older order, or
 * one placed on another device) the picture is looked up in the catalog by the item's title.
 * Best effort: any failure just leaves the placeholder icon.
 */
async function imageFromCatalog(title: string): Promise<string | undefined> {
  const attempts = [title, title.split(/\s[·\-–—]\s/)[0] ?? title].filter((value, index, all) => value && all.indexOf(value) === index)
  for (const search of attempts) {
    try {
      const { data } = await apiClient.get<{
        data: Array<{ images?: Array<{ key?: string; url?: string; sortOrder?: number }> | null }>
      }>('/products', { params: { search: search.slice(0, 120), limit: 1 } })
      const images = [...(data.data[0]?.images ?? [])].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
      const url = mediaUrl(images[0])
      if (url) return url
    } catch {
      // Try the next title, or give up quietly.
    }
  }
  return undefined
}

export const liveOrdersApi = {
  list: async () => (await apiClient.get<{ data: ApiOrder[] }>('/orders', { params: { limit: 100 } })).data.data.map(toOrder),
  getById: async (id: string) => {
    const order = toOrder((await apiClient.get<ApiOrder>(`/orders/${id}`)).data)
    if (order.image || !order.partName) return order
    return { ...order, image: await imageFromCatalog(order.partName) }
  },
  getTracking: async (id: string) => trackingFor((await liveOrdersApi.getById(id)).status),
  /** Customer cancel: allowed only while the order is PENDING_PAYMENT. */
  cancel: async (id: string) => toOrder(await cancelOrder(id)),
  /** The backend only has a test payment. */
  pay: async (id: string) => {
    // Same logical payment as checkout, so the same key: retrying never pays twice.
    const { order } = await createPaymentAttempt(id, `pay-${id}`, 'SUCCESS')
    return toOrder(order)
  },
}