/** Checkout route paths. The checkout is opened for one quote. */
export const CHECKOUT_ROUTES = {
  root: '/checkout',
  quote: (quoteId: string) => `/checkout/${quoteId}`,
} as const
