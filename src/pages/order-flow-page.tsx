import { OrderFlow } from '@/features/services/components/order-flow'
import type { CustomRequestType } from '@/features/services/types/custom-request.types'

/** Target of the order type step: opens steps 2–5 for the chosen type. */
export function OrderFlowPage({ type }: { type: CustomRequestType }) {
  return <OrderFlow type={type} />
}
