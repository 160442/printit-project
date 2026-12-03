import { useQuery } from '@tanstack/react-query'
import { getOrder, listOrders } from '../endpoints/orders.api'
import { mapOrder } from '../mappers/order.mapper'
import { queryKeys } from './keys'

export function useOrders() {
  return useQuery({
    queryKey: queryKeys.orders.list(),
    queryFn: async () => (await listOrders()).data.map(mapOrder),
  })
}

export function useOrder(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.orders.detail(id ?? ''),
    enabled: Boolean(id),
    queryFn: async () => mapOrder(await getOrder(id as string)),
  })
}
