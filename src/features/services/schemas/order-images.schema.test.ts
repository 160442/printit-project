import { describe, expect, it } from 'vitest'
import { MAX_PHOTOS, MAX_PHOTO_SIZE_BYTES } from '@/shared/config/photo-limits'
import { orderImagesSchema, validateOrderImage } from './order-images.schema'

describe('custom-order photo validation', () => {
  it('accepts the image formats shown in the Figma upload step', () => {
    for (const type of ['image/jpeg', 'image/png', 'image/webp']) {
      expect(validateOrderImage(new File(['image'], `part.${type.split('/')[1]}`, { type }))).toBeNull()
    }
  })

  it('rejects unsupported, empty and over-limit images', () => {
    expect(validateOrderImage(new File(['x'], 'part.gif', { type: 'image/gif' }))).toBe('type')
    expect(validateOrderImage(new File([], 'empty.png', { type: 'image/png' }))).toBe('empty')
    const oversized = new File([new Uint8Array(MAX_PHOTO_SIZE_BYTES + 1)], 'large.png', { type: 'image/png' })
    expect(validateOrderImage(oversized)).toBe('size')
  })

  it('enforces one to five images before the request can continue', () => {
    const image = new File(['image'], 'part.png', { type: 'image/png' })
    expect(orderImagesSchema.safeParse({ images: Array.from({ length: MAX_PHOTOS }, () => image) }).success).toBe(true)
    expect(orderImagesSchema.safeParse({ images: Array.from({ length: MAX_PHOTOS + 1 }, () => image) }).success).toBe(false)
    expect(orderImagesSchema.safeParse({ images: [] }).success).toBe(false)
  })
})
