import { describe, expect, it } from 'vitest'
import { ar } from '@/shared/i18n/ar'
import { createLoginSchema, createRegisterSchema } from './auth.schema'

const v = ar.auth.validation
const valid = {
  fullName: 'سولين أحمد',
  email: 'soleen@example.com',
  phone: '0944123456',
  password: 'Passw0rd!',
  confirmPassword: 'Passw0rd!',
}

describe('createLoginSchema', () => {
  const schema = createLoginSchema(v)
  it('requires email and password', () => {
    const result = schema.safeParse({ email: '', password: '' })
    expect(result.success).toBe(false)
  })
  it('accepts a valid login', () => {
    expect(schema.safeParse({ email: 'a@b.co', password: 'x' }).success).toBe(true)
  })
})

describe('createRegisterSchema', () => {
  const schema = createRegisterSchema(v)
  it('accepts valid data', () => {
    expect(schema.safeParse(valid).success).toBe(true)
  })
  it('rejects a weak password', () => {
    const result = schema.safeParse({ ...valid, password: 'password', confirmPassword: 'password' })
    expect(result.success).toBe(false)
  })
  it('reports a mismatch on the confirm field', () => {
    const result = schema.safeParse({ ...valid, confirmPassword: 'Different1!' })
    expect(result.success).toBe(false)
    if (!result.success) expect(result.error.issues[0]?.path).toEqual(['confirmPassword'])
  })
})
