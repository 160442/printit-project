import { describe, expect, it } from 'vitest'
import { formatOrderNumber } from '@/features/orders/lib/orderNumber'

describe('formatOrderNumber', () => {
  it('shortens a UUID to PN-XXXX', () => {
    expect(formatOrderNumber('a1b2c3d4-0000-4000-8000-000000000000')).toBe('PN-A1B2')
  })
  it('keeps ids that already look like order numbers', () => {
    expect(formatOrderNumber('PN-1042')).toBe('PN-1042')
  })
})
