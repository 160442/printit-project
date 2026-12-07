import { describe, expect, it } from 'vitest'
import { paymentStateLabel } from '@/features/orders/lib/payment'

describe('paymentStateLabel', () => {
  it('says what the customer actually owes', () => {
    expect(paymentStateLabel({ paymentState: 'pending' })).toBe('بانتظار الدفع')
    expect(paymentStateLabel({ paymentState: 'on-delivery' })).toBe('الدفع عند الاستلام')
    expect(paymentStateLabel({ paymentState: 'paid' })).toBe('مدفوع')
  })
})
