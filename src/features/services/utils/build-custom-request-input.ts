import type {
  CreateCustomRequestInput,
  PreferredColor,
  PreferredMaterial,
} from '../types/custom-request.types'
import type { OrderColor, OrderMaterial } from '../types/order-draft.types'
import type { OrderDraftSnapshot } from '../store/order-draft.store'
import { buildOrderReviewSummary } from './order-review.utils'
import { draftToMillimeters } from './order-measurements.utils'

/** UI choices → the backend's enums. The Arabic label also stays in the description. */
const MATERIAL_TO_API: Record<OrderMaterial, PreferredMaterial> = {
  HARD: 'PLA',
  FLEXIBLE: 'TPU',
  HEAT_RESISTANT: 'PETG',
}
const COLOR_TO_API: Record<OrderColor, PreferredColor> = {
  GREEN: 'GREEN',
  RED: 'RED',
  WHITE: 'WHITE',
  YELLOW: 'YELLOW',
  PURPLE: 'OTHER',
}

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
    preferredMaterial: draft.specifications.material
      ? MATERIAL_TO_API[draft.specifications.material]
      : undefined,
    preferredColor: draft.specifications.color
      ? COLOR_TO_API[draft.specifications.color]
      : undefined,
  }
}
