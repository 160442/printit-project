/**
 * Orders route paths ("طلباتي" and order tracking).
 *
 * `/orders` and `/track/:id` belong to the shop's own pages, so this feature lives under `/my-orders`.
 */
export const ORDERS_ROUTES = {
  root: '/my-orders',
  detail: (orderId: string) => `/my-orders/${orderId}`,
} as const
