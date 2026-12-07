import { useQuery } from '@tanstack/react-query'
import { ordersApi } from '@/features/orders/api/orders.api'
import { orderKeys } from '@/features/orders/api/queryKeys'

export function useOrders() {
  return useQuery({ queryKey: orderKeys.all, queryFn: ordersApi.list })
}

export function useOrder(id: string | undefined) {
  return useQuery({
    queryKey: orderKeys.detail(id),
    queryFn: () => ordersApi.getById(id!),
    enabled: Boolean(id),
  })
}

export function useTracking(id: string | undefined) {
  return useQuery({
    queryKey: orderKeys.tracking(id),
    queryFn: () => ordersApi.getTracking(id!),
    enabled: Boolean(id),
  })
}
