import { describe, expect, it } from 'vitest'
import { isSyrianPhone } from './validation'

describe('isSyrianPhone', () => {
  it('accepts a normal mobile number', () => {
    expect(isSyrianPhone('0944123456')).toBe(true)
  })
  it('accepts Arabic-Indic digits', () => {
    expect(isSyrianPhone('٠٩٤٤١٢٣٤٥٦')).toBe(true)
  })
  it('rejects short numbers', () => {
    expect(isSyrianPhone('0944')).toBe(false)
  })
})
