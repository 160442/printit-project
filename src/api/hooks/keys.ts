export const queryKeys = {
  orders: {
    all: ['orders'] as const,
    list: () => ['orders', 'list'] as const,
    detail: (id: string) => ['orders', 'detail', id] as const,
    photo: (quoteId: string) => ['orders', 'photo', quoteId] as const,
  },
  quotes: {
    checkout: (id: string) => ['quotes', 'checkout', id] as const,
  },
}
