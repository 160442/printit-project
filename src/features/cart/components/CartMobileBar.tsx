import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { useAnimatedNumber } from '@/shop/shared/hooks'
import { CATALOG_SHIPPING_FEE, SHIPPING_PENDING_LABEL, formatLs } from '@/features/cart/config'
import { selectCartTotal, useCartStore } from '@/features/cart/store/cart.store'

/** Phones: the total and the checkout button stay within thumb reach while the list scrolls. */
export function CartMobileBar() {
  const subtotal = useCartStore(selectCartTotal)
  const total = useAnimatedNumber(subtotal === 0 ? 0 : subtotal + CATALOG_SHIPPING_FEE)

  return (
    <div className="animate-bar-up fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-border/10 bg-muted p-3 lg:hidden">
      <div>
        <p className="text-xs text-foreground">{SHIPPING_PENDING_LABEL ? 'المجموع قبل التوصيل' : 'الإجمالي مع التوصيل'}</p>
        <p className="text-lg font-extrabold text-foreground">{formatLs(total)}</p>
      </div>
      <Link
        to="/checkout"
        className="btn-effect--stingray inline-flex h-11 items-center justify-center gap-3 rounded-[4px] bg-primary px-6 text-sm font-bold text-[#3b1d55] focus-visible:ring-3 focus-visible:ring-primary/60 focus-visible:outline-none"
      >
        المتابعة للدفع
        <ArrowLeft className="size-4" />
      </Link>
    </div>
  )
}
