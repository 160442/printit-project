import {
  COLOR_LABELS,
  DEFAULT_REQUEST_QUANTITY,
  MATERIAL_LABELS,
} from '../constants/request-specifications'
import { REQUEST_REVIEW_COPY as COPY, REQUEST_TYPE_LABELS } from '../constants/request-review'
import type { CustomRequestType } from '../types/custom-request.types'
import type { RequestSpecificationsValues } from '../types/request-specifications.types'
import {
  fromMillimeters,
  parseMeasurementText,
  toMillimeters,
  type RequestMeasurementsDraft,
} from './request-measurements.utils'

/** Plain, serializable summary of the draft (no `File` objects). */
export interface RequestReviewSummaryData {
  requestType: string
  dimensions: string
  material: string
  color: string
  notes: string
  quantity: number | null
  frontImageName: string | null
}

function formatNumber(value: number): string {
  return String(Math.round(value * 100) / 100)
}

/** "L × W × H cm" (always centimeters), or a fallback when not entered. */
export function formatDimensions(draft: RequestMeasurementsDraft): string {
  const toCm = (text: string): number | null => {
    const parsed = parseMeasurementText(text)
    if (parsed === null || Number.isNaN(parsed) || parsed <= 0) return null
    return fromMillimeters(toMillimeters(parsed, draft.unit), 'cm')
  }
  const values = [draft.length, draft.width, draft.height].map(toCm)
  if (values.some((v) => v === null)) {
    return COPY.notProvided
  }
  return `${values.map((v) => formatNumber(v as number)).join(' × ')} cm`
}

export function buildReviewSummary(input: {
  type: CustomRequestType | null
  measurements: RequestMeasurementsDraft
  specifications: RequestSpecificationsValues
  frontImage: File | null
}): RequestReviewSummaryData {
  const { type, measurements, specifications, frontImage } = input
  const notes = measurements.notes.trim()
  return {
    requestType: type ? REQUEST_TYPE_LABELS[type] : COPY.notProvided,
    dimensions: formatDimensions(measurements),
    material: MATERIAL_LABELS[specifications.material],
    color: COLOR_LABELS[specifications.color],
    notes: notes || COPY.noNotes,
    quantity: DEFAULT_REQUEST_QUANTITY,
    frontImageName: frontImage?.name ?? null,
  }
}
