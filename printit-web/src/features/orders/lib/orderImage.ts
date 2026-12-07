const STORAGE_KEY = 'printit-order-images'

function readAll(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Record<string, string>
  } catch {
    return {}
  }
}

/**
 * The orders API returns no picture for an order item, so the picture the customer saw in the
 * cart is remembered per order in this browser. Orders made elsewhere show the placeholder icon
 * until the API adds an image to order items.
 */
export function rememberOrderImage(orderId: string, image: string | undefined): void {
  if (!image) return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readAll(), [orderId]: image }))
  } catch {
    // Private mode / quota: the placeholder is shown instead.
  }
}

export function recallOrderImage(orderId: string): string | undefined {
  return readAll()[orderId]
}