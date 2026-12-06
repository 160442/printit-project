import { OrderFlow } from '@/features/services/components/order-flow'
import type { CustomRequestType } from '@/features/services/types/custom-request.types'

/** Steps 2–5 of the Figma custom-order flow. */
export function OrderFlowPage({ type }: { type: CustomRequestType }) {
  return <OrderFlow type={type} />
}
