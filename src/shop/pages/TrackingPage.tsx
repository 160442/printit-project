import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link, useParams } from 'react-router'
import { getErrorText } from '@/api/errors'
import { liveOrdersApi } from '@/shop/features/orders/api/orders.live'
import { Container, PageHeading } from '@/shop/shared/components/layout'
import { ORDER_STATUS_META, TrackingSummary, TrackingTimeline, useOrder, useTracking } from '@/shop/features/orders'
import { Button } from '@/shop/shared/components/ui/button'
import { PageSpinner } from '@/shop/shared/components/ui/spinner'

export function TrackingPage() {
  const { id } = useParams<{ id: string }>()
  const { data: order, isLoading } = useOrder(id)
  const { data: steps } = useTracking(id)

  const queryClient = useQueryClient()
  const pay = useMutation({
    mutationFn: () => liveOrdersApi.pay(id!),
    onSuccess: () => queryClient.invalidateQueries(),
  })

  const cancel = useMutation({
    mutationFn: () => liveOrdersApi.cancel(id!),
    onSuccess: () => queryClient.invalidateQueries(),
  })

  if (isLoading) {
    return (
      <Container className="py-16">
        <PageSpinner />
      </Container>
    )
  }

  if (!order) {
    return (
      <Container className="pt-10 pb-16 sm:pt-14">
        <PageHeading title="الطلب غير موجود." description="تأكد من رقم الطلب أو ارجع إلى قائمة طلباتك." />
        <Button render={<Link to="/orders" />}>طلباتي</Button>
      </Container>
    )
  }

  const status = ORDER_STATUS_META[order.status]

  return (
    <div>
      <Container className="pt-10 pb-16 sm:pt-14 sm:pb-24">
        <h1 className="text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">{order.awaitingPayment ? 'طلبك بانتظار الدفع.' : status.trackingTitle}</h1>
        <p className="mt-3 text-xs text-muted-foreground">
          {order.sourceLabel} · {order.awaitingPayment ? 'بانتظار الدفع' : 'تم تأكيد الدفع'} · <bdi>{order.id}</bdi>
        </p>

        {order.awaitingPayment && (
          <div className="mt-4 space-y-2">
            <div className="flex flex-wrap gap-2">
              <Button disabled={pay.isPending || cancel.isPending} onClick={() => pay.mutate()}>
                ادفع الآن (دفع تجريبي)
              </Button>
              <Button
                variant="outline"
                disabled={pay.isPending || cancel.isPending}
                onClick={() => cancel.mutate()}
              >
                إلغاء الطلب
              </Button>
            </div>
            {(pay.isError || cancel.isError) && (
              <p className="text-sm text-destructive" role="alert">
                {getErrorText(pay.error ?? cancel.error)}
              </p>
            )}
          </div>
        )}

        <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <section className="pi-card p-5 sm:p-6">
            <h2 className="text-lg font-bold text-foreground">من الفكرة لبابك.</h2>

            <div className="mt-5">
              {steps?.length ? (
                <TrackingTimeline steps={steps} />
              ) : (
                <p className="text-sm text-muted-foreground">لا توجد بيانات تتبّع بعد.</p>
              )}
            </div>
          </section>

          <TrackingSummary order={order} />
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          التصنيع: 3 أيام عمل بعد الدفع، التوصيل: 2–3 أيام عمل بعد التصنيع. المواعيد تقديرية.
        </p>
      </Container>
    </div>
  )
}
