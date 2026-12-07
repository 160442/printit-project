/** Query keys of the custom-request / quote feature. */
export const quoteKeys = {
  requests: ['requests'] as const,
  request: (id: string | null | undefined) => ['request', id] as const,
  quote: (id: string | null | undefined) => ['quote', id] as const,
  liveQuote: (id: string | null | undefined) => ['live-quote', id] as const,
  shipping: (id: string | null | undefined) => ['shipping', id] as const,
}
