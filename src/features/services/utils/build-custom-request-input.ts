import type { CreateCustomRequestInput } from '../types/custom-request.types'
import type { OrderDraftSnapshot } from '../store/order-draft.store'
import { buildOrderReviewSummary } from './order-review.utils'
import { draftToMillimeters } from './order-measurements.utils'

/**
 * Maps the order draft onto the existing `POST /custom-requests` input
 * (title ≥ 3 and description ≥ 15 characters on the backend).
 */
export function buildCustomRequestInput(draft: OrderDraftSnapshot): CreateCustomRequestInput {
  if (!draft.type) throw new Error('Order type is missing')
  const summary = buildOrderReviewSummary(draft)

  return {
    type: draft.type,
    title: summary.orderType,
    description: [
      `${summary.orderType}`,
      `الأبعاد: ${summary.dimensions}`,
      `المادة: ${summary.material}`,
      `اللون: ${summary.color}`,
      `ملاحظات: ${summary.notes}`,
    ].join('\n'),
    quantity: 1,
    measurements: draftToMillimeters(draft.measurements),
    photos: draft.images,
  }
}
