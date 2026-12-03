import { selectCartCount, selectCartTotal, useCartStore } from '../store/cart.store'

export function useCart() {
  const items = useCartStore((state) => state.items)
  const count = useCartStore(selectCartCount)
  const total = useCartStore(selectCartTotal)
  const add = useCartStore((state) => state.add)
  const remove = useCartStore((state) => state.remove)
  const setQuantity = useCartStore((state) => state.setQuantity)
  const clear = useCartStore((state) => state.clear)

  return { items, count, total, add, remove, setQuantity, clear }
}
