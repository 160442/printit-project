import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartLine } from '@/shop/shared/types'

interface AddItem {
  id: string
  variantId?: string
  name: string
  price: number
  subtitle?: string
  image?: string
}

interface CartState {
  items: CartLine[]
  add: (item: AddItem, quantity?: number) => void
  /** Lines are identified by variant (same part in two colours = two lines). */
  remove: (lineKey: string) => void
  setQuantity: (lineKey: string, quantity: number) => void
  clear: () => void
}

export const lineKey = (line: Pick<CartLine, 'productId' | 'variantId'>) => line.variantId ?? line.productId

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (item, quantity = 1) =>
        set((state) => {
          const key = item.variantId ?? item.id
          const existing = state.items.find((line) => lineKey(line) === key)
          if (existing) {
            return {
              items: state.items.map((line) =>
                lineKey(line) === key ? { ...line, quantity: Math.min(100, line.quantity + quantity) } : line,
              ),
            }
          }
          return {
            items: [
              ...state.items,
              {
                productId: item.id,
                variantId: item.variantId ?? item.id,
                name: item.name,
                price: item.price,
                subtitle: item.subtitle,
                image: item.image,
                quantity,
              },
            ],
          }
        }),
      remove: (key) => set((state) => ({ items: state.items.filter((line) => lineKey(line) !== key) })),
      setQuantity: (key, quantity) =>
        set((state) => ({
          items: state.items.map((line) =>
            lineKey(line) === key ? { ...line, quantity: Math.min(100, Math.max(1, quantity)) } : line,
          ),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: 'printit.cart' },
  ),
)

export const selectCartCount = (state: CartState) =>
  state.items.reduce((sum, line) => sum + line.quantity, 0)

export const selectCartTotal = (state: CartState) =>
  state.items.reduce((sum, line) => sum + line.price * line.quantity, 0)
