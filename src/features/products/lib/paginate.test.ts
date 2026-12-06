import { describe, expect, it } from 'vitest'
import { paginate } from '@/features/products/lib/paginate'

const items = Array.from({ length: 30 }, (_, i) => i + 1)

describe('paginate', () => {
  it('returns 12 items per page by default', () => {
    const page = paginate(items, 1)
    expect(page.items).toHaveLength(12)
    expect(page.total).toBe(30)
  })
  it('returns the remainder on the last page', () => {
    expect(paginate(items, 3).items).toEqual([25, 26, 27, 28, 29, 30])
  })
  it('treats a bad page number as page 1', () => {
    expect(paginate(items, 0).page).toBe(1)
  })
})
