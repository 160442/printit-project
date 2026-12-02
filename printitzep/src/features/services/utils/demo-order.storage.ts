import type { RequestReviewSummaryData } from './request-review.utils'

export const DEMO_ORDER_STORAGE_KEY = 'printit:demo-order'

/** `LOCAL-` + 6 digits. Local to this device; never a production order number. */
function generateLocalReference(): string {
  const [random] = crypto.getRandomValues(new Uint32Array(1))
  return `LOCAL-${String(100000 + (random % 900000))}`
}

/**
 * Saves the order summary on this device only. Nothing is sent to the
 * backend and the uploaded images are never stored (only the file name).
 * Returns the generated local reference, or `null` when the browser refuses
 * (private mode, quota).
 */
export function saveDemoOrder(summary: RequestReviewSummaryData): string | null {
  try {
    const reference = generateLocalReference()
    localStorage.setItem(
      DEMO_ORDER_STORAGE_KEY,
      JSON.stringify({ ...summary, reference, savedAt: new Date().toISOString() }),
    )
    return reference
  } catch {
    return null
  }
}
