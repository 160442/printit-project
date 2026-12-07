import { useMutation, useQueryClient } from '@tanstack/react-query'
import { liveOrdersApi } from '../api/orders.live'
import { orderKeys } from '../api/queryKeys'

/** Pay now / cancel for one order. Only this order and the orders list are refreshed afterwards. */
export function useOrderActions(id: string | undefined) {
  const queryClient = useQueryClient()
  const refreshOrder = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: orderKeys.detail(id) }),
      queryClient.invalidateQueries({ queryKey: orderKeys.tracking(id) }),
      queryClient.invalidateQueries({ queryKey: orderKeys.all }),
    ])

  const pay = useMutation({ mutationFn: () => liveOrdersApi.pay(id!), onSuccess: refreshOrder })
  const cancel = useMutation({ mutationFn: () => liveOrdersApi.cancel(id!), onSuccess: refreshOrder })
  return { pay, cancel }
}
