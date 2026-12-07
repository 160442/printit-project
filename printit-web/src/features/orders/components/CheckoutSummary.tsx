import { CATALOG_SHIPPING_FEE, SHIPPING_PENDING_LABEL, formatLs, selectCartTotal, useCartStore } from '@/features/cart'
import { Button } from '@/shop/shared/components/ui/button'
import { Spinner } from '@/shop/shared/components/ui/spinner'

/** Display-only estimates; the real schedule comes from the backend. */
const MANUFACTURING_ESTIMATE = '3 أيام عمل'
const DELIVERY_ESTIMATE = '2–3 أيام عمل بعدها'

interface CheckoutSummaryProps {
  /** id of the <form> this summary submits (the button lives outside the form). */
  formId: string
  pending: boolean
}

export function CheckoutSummary({ formId, pending }: CheckoutSummaryProps) {
  const items = useCartStore((state) => state.items)
  const subtotal = useCartStore(selectCartTotal)
  const shipping = subtotal === 0 ? 0 : CATALOG_SHIPPING_FEE
  const total = subtotal + shipping

  const rows = [
    ...items.map((line) => ({
      key: line.variantId ?? line.productId,
      label: line.quantity > 1 ? `${line.name} × ${line.quantity}` : line.name,
      value: formatLs(line.price * line.quantity),
    })),
    { key: 'shipping', label: 'التوصيل', value: SHIPPING_PENDING_LABEL ?? formatLs(shipping) },
    { key: 'total', label: SHIPPING_PENDING_LABEL ? 'المجموع قبل التوصيل' : 'الإجمالي', value: formatLs(total) },
  ]

  return (
    <aside className="pi-card h-fit space-y-4 p-5 lg:sticky lg:top-32">
      <h2 className="text-lg font-bold text-foreground">ملخص الطلب</h2>
      <p className="text-xs text-muted-foreground">طلب من المكتبة</p>

      <dl className="space-y-3 text-xs">
        {rows.map((row) => (
          <div key={row.key} className="flex items-center justify-between gap-3">
            <dt className="min-w-0 text-muted-foreground">{row.label}</dt>
            <dd className="shrink-0 font-bold text-foreground">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="space-y-1 text-xs text-muted-foreground">
        <p>التصنيع: {MANUFACTURING_ESTIMATE}</p>
        <p>التوصيل: {DELIVERY_ESTIMATE}</p>
      </div>

      <Button type="submit" form={formId} className="w-full" disabled={pending}>
        {pending ? (
          <span className="inline-flex items-center justify-center gap-2">
            <Spinner label="جاري تأكيد الطلب" className="[&_svg]:size-4 [&_svg]:text-current" />
            <span aria-hidden>جاري تأكيد الطلب…</span>
          </span>
        ) : (
          'تأكيد الطلب'
        )}
      </Button>
    </aside>
  )
}
