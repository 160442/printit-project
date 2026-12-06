import { COLOR_LABELS, MATERIAL_LABELS } from '../constants/order-material'
import { ORDER_REVIEW_COPY as COPY } from '../constants/order-review'
import { ORDER_TYPE_LABELS } from '../constants/order-type-options'
import type { CustomRequestType } from '../types/custom-request.types'
import type { OrderSpecifications } from '../types/order-draft.types'
import { normalizeNumericText, type OrderMeasurementsDraft } from './order-measurements.utils'

export interface OrderReviewSummary {
  orderType: string
  dimensions: string
  color: string
  material: string
  notes: string
}

/** "L × W × H unit", using the values and the unit the user entered. */
export function formatDimensions({ length, width, height, unit }: OrderMeasurementsDraft): string {
  const values = [length, width, height].map(normalizeNumericText)
  if (values.some((value) => value === '')) return COPY.notProvided
  return `${values.join(' × ')} ${unit}`
}

/** Builds the review text from the live draft; nothing here is sample data. */
export function buildOrderReviewSummary(input: {
  type: CustomRequestType | null
  measurements: OrderMeasurementsDraft
  specifications: OrderSpecifications
}): OrderReviewSummary {
  const { type, measurements, specifications } = input
  const { material, color } = specifications
  return {
    orderType: type ? ORDER_TYPE_LABELS[type] : COPY.notProvided,
    dimensions: formatDimensions(measurements),
    color: color ? COLOR_LABELS[color] : COPY.notProvided,
    material: material ? MATERIAL_LABELS[material] : COPY.notProvided,
    notes: measurements.notes.trim() || COPY.noNotes,
  }
}
