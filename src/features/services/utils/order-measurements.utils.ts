export type MeasurementUnit = 'mm' | 'cm'

export type MeasurementFieldKey = 'length' | 'width' | 'height'

/**
 * Draft held by the order flow. Values are the text the user typed, in the
 * selected unit, so partial input survives navigation between steps.
 */
export interface OrderMeasurementsDraft {
  unit: MeasurementUnit
  length: string
  width: string
  height: string
  /** Optional free text: extra measurements and usage description. */
  notes: string
}

/** Backend limit of the free-text notes. */
export const MAX_MEASUREMENT_NOTES_LENGTH = 1000

export const INITIAL_MEASUREMENTS_DRAFT: OrderMeasurementsDraft = {
  unit: 'mm',
  length: '',
  width: '',
  height: '',
  notes: '',
}

/** Matches the backend `measurementsSchema` upper bound. */
export const MAX_MEASUREMENT_MM = 2000

const MM_PER_CM = 10
const DISPLAY_PRECISION = 1e4
const DIMENSION_KEYS = ['length', 'width', 'height'] as const

/** Accepts Arabic-Indic digits and the Arabic decimal separator. */
export function normalizeNumericText(text: string): string {
  return text
    .trim()
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u066b,\u060c]/g, '.')
}

/** Returns a finite number, `null` for empty text, `NaN` for invalid text. */
export function parseMeasurementText(text: string): number | null {
  const normalized = normalizeNumericText(text)
  if (normalized === '') return null
  if (!/^-?\d*\.?\d+$|^-?\d+\.$/.test(normalized)) return Number.NaN
  return Number(normalized)
}

function round(value: number): number {
  return Math.round(value * DISPLAY_PRECISION) / DISPLAY_PRECISION
}

export function toMillimeters(value: number, unit: MeasurementUnit): number {
  return round(unit === 'cm' ? value * MM_PER_CM : value)
}

export function fromMillimeters(mm: number, unit: MeasurementUnit): number {
  return round(unit === 'cm' ? mm / MM_PER_CM : mm)
}

/** Re-expresses a typed value in another unit; empty or invalid text is kept as typed. */
function convertText(text: string, from: MeasurementUnit, to: MeasurementUnit): string {
  const parsed = parseMeasurementText(text)
  if (parsed === null || Number.isNaN(parsed)) return text
  return String(fromMillimeters(toMillimeters(parsed, from), to))
}

/** The selected unit decides how every dimension is read; values keep their physical size. */
export function convertMeasurementsDraftUnit(
  draft: OrderMeasurementsDraft,
  to: MeasurementUnit,
): OrderMeasurementsDraft {
  if (draft.unit === to) return draft
  return {
    ...draft,
    unit: to,
    length: convertText(draft.length, draft.unit, to),
    width: convertText(draft.width, draft.unit, to),
    height: convertText(draft.height, draft.unit, to),
  }
}

export function maxMeasurementInUnit(unit: MeasurementUnit): number {
  return fromMillimeters(MAX_MEASUREMENT_MM, unit)
}

/** All three dimensions are required, positive and within the backend limit. */
export function isMeasurementsDraftValid(draft: OrderMeasurementsDraft): boolean {
  return DIMENSION_KEYS.every((key) => {
    const parsed = parseMeasurementText(draft[key])
    return (
      parsed !== null &&
      !Number.isNaN(parsed) &&
      parsed > 0 &&
      toMillimeters(parsed, draft.unit) <= MAX_MEASUREMENT_MM
    )
  })
}

/** Backend contract: always millimeters. */
export function draftToMillimeters(draft: OrderMeasurementsDraft) {
  const toMm = (text: string): number | undefined => {
    const parsed = parseMeasurementText(text)
    if (parsed === null || Number.isNaN(parsed) || parsed <= 0) return undefined
    return toMillimeters(parsed, draft.unit)
  }
  return {
    lengthMm: toMm(draft.length),
    widthMm: toMm(draft.width),
    heightMm: toMm(draft.height),
    notes: draft.notes.trim() || undefined,
  }
}
