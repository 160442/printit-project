const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/**
 * The order number the customer sees: `PN-XXXX`, the same in the confirmation page, the orders
 * list and the tracking page. Ids that already look like `PN-1042` are kept as they are.
 */
export function formatOrderNumber(id: string): string {
  if (!UUID.test(id)) return id
  return `PN-${id.replace(/-/g, '').slice(0, 4).toUpperCase()}`
}
