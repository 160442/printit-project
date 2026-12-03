import { Link, useParams } from 'react-router'
import { Container } from '@/shop/shared/components/layout'
import { useOrder } from '@/shop/features/orders'
import { formatLs } from '@/shop/features/products'
import { Skeleton } from '@/shop/shared/components/ui/skeleton'

export function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const { data: order, isLoading } = useOrder(orderId)

  const rows = order
    ? [
        { label: 'المبلغ الكلي', value: formatLs(order.total) },
        { label: 'طريقة الدفع', value: order.paymentMethod },
        { label: 'التوصيل', value: order.address.split('،')[0]?.trim() ?? order.address },
      ]
    : []

  // "مقبض باب غسالة · كحلي · PETG" then "120 × 32 × 24 مم · قطعة واحدة"
  const [material, size] = order ? [order.specLines[0], order.specLines[1]] : []
  const [colorAndQty, plastic] = material ? material.split(' · قطعة واحدة · ') : []
  const specTop = order ? [order.partName, colorAndQty, plastic].filter(Boolean).join(' · ') : ''
  const specBottom = order ? [size, 'قطعة واحدة'].filter(Boolean).join(' · ') : ''

  return (
    <div>
      <Container className="pt-10 pb-16 sm:pt-14 sm:pb-24">
        <h1 className="text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">تم تأكيد طلبك.</h1>
        <p className="mt-3 text-xs text-muted-foreground">قطعتك على أول الطريق… ومنبقى معك لحد ما تصير بإيدك.</p>

        <section className="pi-card mt-8 p-5 sm:p-8">
          <p className="text-3xl font-extrabold text-foreground">
            <bdi>{orderId}</bdi>
          </p>

          {isLoading ? (
            <Skeleton className="mt-6 h-32 w-full" />
          ) : order ? (
            <>
              <div className="mt-4 space-y-1 text-xs text-muted-foreground">
                <p>{specTop}</p>
                <p>{specBottom}</p>
              </div>

              <dl className="mt-6 space-y-4 text-xs">
                {rows.map((row) => (
                  <div key={row.label} className="grid grid-cols-2 items-center gap-3">
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd className="font-bold text-foreground">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : null}

          <div className="mt-6 space-y-3 text-xs text-muted-foreground">
            <p>التالي: التصميم، ثم الطباعة والتجهيز والشحن.</p>
            <p>التصنيع: 3 أيام عمل، التوصيل: 2–3 أيام عمل بعد التصنيع.</p>
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <Link to="/orders" className="pi-btn pi-btn-outline btn-effect--sweep">
              عرض طلباتي
            </Link>
            <Link to={`/track/${orderId ?? ''}`} className="pi-btn pi-btn-solid btn-effect--stingray">
              تتبع الطلب
            </Link>
          </div>
        </section>
      </Container>
    </div>
  )
}
