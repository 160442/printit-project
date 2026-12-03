/**
 * Catalog shipping is a fixed fee decided by the backend (CATALOG_SHIPPING_FEE_MINOR).
 * The frontend never sends prices: this value is only for display until the server
 * returns the real totals from POST /api/v1/orders.
 */
export const CATALOG_SHIPPING_FEE = 15

export function formatLs(value: number): string {
  return `${new Intl.NumberFormat('en-US').format(value)} ل.س`
}
