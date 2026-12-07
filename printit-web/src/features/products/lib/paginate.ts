import type { PartsPage } from '@/shop/shared/types'

/** Library page size, as in the design: a 3-column grid of 12 cards. */
export const PARTS_PAGE_SIZE = 12

/** Slices a full list into one page (used by the local demo data and the mock API). */
export function paginate<T>(items: T[], page = 1, pageSize = PARTS_PAGE_SIZE): Omit<PartsPage, 'items'> & { items: T[] } {
  const safePage = Math.max(1, Math.floor(page))
  const start = (safePage - 1) * pageSize
  return { items: items.slice(start, start + pageSize), total: items.length, page: safePage, pageSize }
}
