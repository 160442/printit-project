import { describe, expect, it } from 'vitest'
import { buildCustomRequestInput } from './build-custom-request-input'
import type { OrderDraftSnapshot } from '../store/order-draft.store'

const draft: OrderDraftSnapshot = {
  type: 'BROKEN_PART',
  images: [],
  measurements: {
    unit: 'cm',
    length: '2.5',
    width: '4',
    height: '1.2',
    notes: 'فتحة تثبيت من الجهة الخلفية',
  },
  specifications: { material: 'FLEXIBLE', color: 'PURPLE' },
}

describe('buildCustomRequestInput', () => {
  it('maps material and colour selections to the API enums', () => {
    const input = buildCustomRequestInput(draft)

    expect(input.preferredMaterial).toBe('TPU')
    expect(input.preferredColor).toBe('OTHER')
  })

  it('converts centimetres into millimetres for the API', () => {
    const input = buildCustomRequestInput(draft)

    expect(input.measurements).toEqual({
      lengthMm: 25,
      widthMm: 40,
      heightMm: 12,
      notes: 'فتحة تثبيت من الجهة الخلفية',
    })
  })

  it('sends the selected request type and includes the review details in the description', () => {
    const input = buildCustomRequestInput(draft)

    expect(input.type).toBe('BROKEN_PART')
    expect(input.quantity).toBe(1)
    expect(input.description).toContain('الأبعاد: 2.5 × 4 × 1.2 cm')
    expect(input.description).toContain('المادة: مرنة')
    expect(input.description).toContain('اللون: بنفسجي')
  })
})
