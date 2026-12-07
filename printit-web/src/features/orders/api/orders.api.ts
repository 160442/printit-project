import { env } from '@/shared/lib/env'
import { apiClient } from '@/shop/shared/lib/axios'
import type { Order, TrackingStep } from '@/shop/shared/types'
import { liveOrdersApi } from '@/features/orders/api/orders.live'

// Library checkout has no endpoint yet, so its demo order numbers stay local.
const isServerId = (id: string) => !env.useMockApi && /^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(id)

export const ordersApi = {
  list: async (): Promise<Order[]> =>
    env.useMockApi ? (await apiClient.get<Order[]>('/orders')).data : liveOrdersApi.list(),

  getById: async (id: string): Promise<Order | null> =>
    isServerId(id)
      ? liveOrdersApi.getById(id)
      : (await apiClient.get<Order | null>(`/orders/${id}`)).data,

  getTracking: async (id: string): Promise<TrackingStep[]> =>
    isServerId(id)
      ? liveOrdersApi.getTracking(id)
      : (await apiClient.get<TrackingStep[]>(`/orders/${id}/tracking`)).data,
}
