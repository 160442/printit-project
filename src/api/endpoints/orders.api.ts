import { apiClient } from '../client'
import type { OrderDto, OrderListDto } from '../types'

export async function listOrders(): Promise<OrderListDto> {
  const { data } = await apiClient.get<OrderListDto>('/orders')
  return data
}

export async function getOrder(id: string): Promise<OrderDto> {
  const { data } = await apiClient.get<OrderDto>(`/orders/${id}`)
  return data
}
