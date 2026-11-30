import type { CustomRequestFlowValues } from './custom-request-flow.types'

/**
 * The slice of the shared request draft (`CustomRequestFlowValues`) that
 * Stage 4 reads and writes. Derived with `Pick` so no second data model exists.
 */
export type RequestSpecificationsValues = Pick<
  CustomRequestFlowValues,
  'usageContext' | 'usageConditions' | 'colorPreference' | 'quantity'
>

export type RequestSpecificationsField = keyof RequestSpecificationsValues

export type RequestSpecificationsErrors = Partial<
  Record<RequestSpecificationsField, string>
>

/**
 * Material recommendation supplied by the parent flow / backend.
 * Stage 4 only displays it; it never computes or lets the user change it.
 */
export interface RecommendedMaterial {
  /** Material name, e.g. "PETG". */
  name: string
  /** Replaces the default "preliminary choice" badge text. */
  statusLabel?: string
  /** Replaces the default explanatory copy. */
  description?: string
}

export interface RequestColorOption {
  /** Stored in `colorPreference` and shown to the customer. */
  value: string
  label: string
}
