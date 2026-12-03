import { useQuery } from '@tanstack/react-query'
import { ordersApi } from '../api/orders.api'

export function useOrders() {
  return useQuery({ queryKey: ['orders'], queryFn: ordersApi.list })
}

export function useOrder(id: string | undefined) {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () => ordersApi.getById(id!),
    enabled: Boolean(id),
  })
}

export function useTracking(id: string | undefined) {
  return useQuery({
    queryKey: ['tracking', id],
    queryFn: () => ordersApi.getTracking(id!),
    enabled: Boolean(id),
  })
}
