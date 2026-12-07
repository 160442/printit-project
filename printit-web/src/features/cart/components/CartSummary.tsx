import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { useAnimatedNumber } from '@/shop/shared/hooks'
import { cn } from '@/shop/shared/lib/utils'
import { CATALOG_SHIPPING_FEE, SHIPPING_PENDING_LABEL, formatLs } from '@/features/cart/config'
import { lineKey, selectCartTotal, useCartStore } from '@/features/cart/store/cart.store'

export function CartSummary() {
  const items = useCartStore((state) => state.items)
  const subtotal = useCartStore(selectCartTotal)
  const shipping = subtotal === 0 ? 0 : CATALOG_SHIPPING_FEE
  const total = useAnimatedNumber(subtotal + shipping)

  return (
    <aside className="bp-card h-fit space-y-5 p-5 sm:p-6 lg:sticky lg:top-32">
      <h2 className="text-lg font-extrabold text-foreground">ملخص الطلب</h2>

      <dl className="space-y-3 text-sm text-foreground">
        {items.map((line) => (
          <div key={lineKey(line)} className="flex justify-between gap-3">
            <dt className="min-w-0">
              {line.name} × {new Intl.NumberFormat('en-US').format(line.quantity)}
            </dt>
            <dd className="shrink-0">{formatLs(line.price * line.quantity)}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-3">
          <dt>التوصيل</dt>
          <dd>{SHIPPING_PENDING_LABEL ?? formatLs(shipping)}</dd>
        </div>
      </dl>

      <div className="flex items-center justify-between border-t border-border/10 pt-5 text-foreground">
        <span className="text-sm font-bold">{SHIPPING_PENDING_LABEL ? 'المجموع قبل التوصيل' : 'الإجمالي'}</span>
        <span className="text-xl font-extrabold">{formatLs(total)}</span>
      </div>

      <p className="text-xs text-foreground">بالليرة السورية، والمبلغ النهائي يظهر بعد تأكيد الطلب.</p>

      <Link
        to="/checkout"
        aria-disabled={subtotal === 0}
        className={cn(
          'btn-effect--stingray flex h-12 w-full items-center justify-center gap-3 rounded-[4px] bg-primary text-sm font-bold text-[#3b1d55] transition-colors hover:bg-[#3b1d55] hover:text-primary focus-visible:ring-3 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:outline-none active:translate-y-px',
          subtotal === 0 && 'pointer-events-none opacity-50',
        )}
      >
        المتابعة للدفع
        <ArrowLeft className="size-4" />
      </Link>

      <p className="text-xs text-foreground">يمكنك تأكيد هاتفك في الخطوة الثانية.</p>
    </aside>
  )
}
