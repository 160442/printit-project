/** Query keys of the orders feature. Always use these, never inline arrays. */
export const orderKeys = {
  all: ['orders'] as const,
  detail: (id: string | undefined) => ['order', id] as const,
  tracking: (id: string | undefined) => ['tracking', id] as const,
}
