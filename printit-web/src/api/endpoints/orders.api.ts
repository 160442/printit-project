import { apiClient } from '../client'
import type { Address, OrderDto, OrderListDto } from '../types'

export async function listOrders(): Promise<OrderListDto> {
  const { data } = await apiClient.get<OrderListDto>('/orders', { params: { limit: 100 } })
  return data
}

export async function getOrder(id: string): Promise<OrderDto> {
  const { data } = await apiClient.get<OrderDto>(`/orders/${id}`)
  return data
}

export interface CreateOrderInput {
  /** Only ids and quantities: the server owns prices, shipping and stock. */
  items: { variantId: string; quantity: number }[]
  shippingAddress: Address
}

/**
 * POST /orders — catalog checkout. Creates a PENDING_PAYMENT order.
 * Same Idempotency-Key + same body replays the same order (200); a new key creates a new one (201).
 */
export async function createOrder(input: CreateOrderInput, idempotencyKey: string): Promise<OrderDto> {
  const { data } = await apiClient.post<OrderDto>('/orders', input, {
    headers: { 'Idempotency-Key': idempotencyKey },
  })
  return data
}

/** PATCH /orders/{id} — the customer can cancel only while the order is PENDING_PAYMENT. */
export async function cancelOrder(id: string): Promise<OrderDto> {
  const { data } = await apiClient.patch<OrderDto>(`/orders/${id}`, { status: 'CANCELLED' })
  return data
}
