/** Orders route paths ("طلباتي" and order tracking). */
export const ORDERS_ROUTES = {
  root: '/orders',
  detail: (orderId: string) => `/orders/${orderId}`,
} as const
