import { beforeEach, describe, expect, it } from 'vitest'
import { useCartStore } from './cart.store'

const item = { id: 'p1', name: 'قطعة', price: 100 }

describe('cart store', () => {
  beforeEach(() => useCartStore.setState({ items: [] }))

  it('adds an item', () => {
    useCartStore.getState().add(item)
    expect(useCartStore.getState().items).toHaveLength(1)
  })
  it('merges the same item into one line', () => {
    useCartStore.getState().add(item, 1)
    useCartStore.getState().add(item, 2)
    const { items } = useCartStore.getState()
    expect(items).toHaveLength(1)
    expect(items[0]?.quantity).toBe(3)
  })
  it('keeps two variants of one part as two lines', () => {
    useCartStore.getState().add({ ...item, variantId: 'v1' })
    useCartStore.getState().add({ ...item, variantId: 'v2' })
    expect(useCartStore.getState().items).toHaveLength(2)
  })
  it('clears the cart', () => {
    useCartStore.getState().add(item)
    useCartStore.getState().clear()
    expect(useCartStore.getState().items).toEqual([])
  })
})
