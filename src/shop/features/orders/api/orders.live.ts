import { cancelOrder } from '@/api/endpoints/orders.api'
import { createPaymentAttempt } from '@/api/endpoints/payments.api'
import { apiClient } from '@/shared/lib/axios'
import { trackingFor } from '@/shop/shared/mocks/data'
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
  return {
    id: order.id,
    kind: order.source === 'CUSTOM' ? 'custom' : 'library',
    partName: first?.title ?? '',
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
    paymentMethod: pending ? 'بانتظار الدفع' : 'دفع تجريبي',
    awaitingPayment: pending,
  }
}

export const liveOrdersApi = {
  list: async () => (await apiClient.get<{ data: ApiOrder[] }>('/orders', { params: { limit: 100 } })).data.data.map(toOrder),
  getById: async (id: string) => toOrder((await apiClient.get<ApiOrder>(`/orders/${id}`)).data),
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
