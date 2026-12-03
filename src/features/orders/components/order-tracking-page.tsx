import { Link, useParams } from 'react-router'
import { TRACKING_STAGES, useOrder, useOrderPhoto } from '@/api'
import { PageError, PageLoading } from '@/shared/components/feedback/page-state'
import { cn } from '@/shared/lib/utils'
import { TRACKING_COPY as COPY, TRACKING_STEPS } from '../constants/order-tracking'
import { ORDERS_ROUTES } from '../routes'

/** Order tracking (RTL): timeline on the right, order summary card on the left. */
export function OrderTrackingPage() {
  const { orderId } = useParams()
  const query = useOrder(orderId)
  const photo = useOrderPhoto(query.data?.quoteId ?? null)

  if (query.isPending) return <PageLoading />
  if (query.isError) return <PageError error={query.error} onRetry={() => query.refetch()} />

  const order = query.data
  const delivered = order.status === 'DELIVERED'
  const cancelled = order.status === 'CANCELLED'

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 py-6 md:px-10 lg:px-16 xl:px-[100px]">
      <header>
        <h1 className="text-4xl leading-[1.45] font-bold sm:text-[47px]">{COPY.heading}</h1>
        <p className="mt-6 text-base leading-[1.45] font-medium">
          {order.statusLabel} · <span dir="ltr">{order.number}</span>.
        </p>
      </header>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_minmax(0,490px)] lg:gap-10">
        <section aria-labelledby="timeline-title" className="px-0 lg:px-7 lg:pt-6">
          <h2 id="timeline-title" className="text-2xl leading-[1.45] font-bold">
            {COPY.timelineTitle}
          </h2>
          {cancelled && <p className="mt-4 text-base font-bold text-destructive">{COPY.cancelled}</p>}
          <ol className="mt-5 space-y-4">
            {TRACKING_STAGES.map((stage, index) => {
              const step = TRACKING_STEPS[index]
              const state =
                delivered || index < order.stageIndex
                  ? 'done'
                  : index === order.stageIndex
                    ? 'current'
                    : 'upcoming'
              return (
                <li
                  key={stage}
                  aria-current={state === 'current' ? 'step' : undefined}
                  className={cn(
                    'rounded-lg px-7 py-6',
                    state === 'current' ? 'bg-primary text-brand' : 'bg-[#f2f4fa] dark:bg-muted',
                  )}
                >
                  <h3 className="text-xl leading-[1.45] font-bold">
                    {COPY.stateLabel[state]} · {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6">{step.text}</p>
                </li>
              )
            })}
          </ol>
        </section>

        <aside className="rounded-2xl border border-border bg-card p-7 lg:order-2">
          {photo.data && (
            <img
              src={photo.data}
              alt={order.title}
              width={432}
              height={238}
              loading="lazy"
              decoding="async"
              className="mb-6 aspect-[432/238] w-full object-cover"
            />
          )}
          <h2 className="text-2xl leading-[1.45] font-bold">{order.title}</h2>
          <div className="mt-4 space-y-1 text-base leading-7">
            <p>{order.specs}</p>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 text-sm">
            <span>
              {COPY.paid} · {order.isPaid ? COPY.paidState.paid : COPY.paidState.unpaid}
            </span>
            <strong className="text-base">{order.total}</strong>
          </div>
          <address className="mt-4 space-y-1 text-base leading-7 not-italic">
            {order.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </address>
          <div className="mt-5 flex justify-end">
            <Link
              to={ORDERS_ROUTES.root}
              className="inline-flex h-10 min-w-40 items-center justify-center rounded-sm border-[1.5px] border-highlight px-6 text-[13px] font-bold text-foreground transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {COPY.help}
            </Link>
          </div>
        </aside>
      </div>

      <p className="mt-10 text-sm leading-6">{COPY.footnote}</p>
    </div>
  )
}
