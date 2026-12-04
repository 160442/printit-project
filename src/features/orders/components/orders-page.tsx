import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useOrders, type OrderView } from '@/api'
import { PageError, PageLoading } from '@/shared/components/feedback/page-state'
import { MyRequests } from '@/shop/features/quote/components/MyRequests'
import { cn } from '@/shared/lib/utils'
import { ORDERS_COPY as COPY } from '../constants/orders'
import { ORDERS_ROUTES } from '../routes'

const btn =
  'inline-flex h-10 min-w-40 items-center justify-center rounded-sm px-6 text-[13px] font-bold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none'
const btnOutline = cn(btn, 'border-[1.5px] border-highlight text-foreground hover:bg-brand hover:text-brand-foreground')
const btnPrimary = cn(btn, 'bg-primary text-brand hover:bg-primary/90')

function Card({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <section aria-label={label} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      {children}
    </section>
  )
}

function OrderBlock({ order, primary }: { order: OrderView; primary: boolean }) {
  return (
    <article>
      <h3 className="text-2xl leading-[1.45] font-bold">
        <span dir="ltr">{order.number}</span> · {order.title}
      </h3>
      <div className="mt-3 space-y-1 text-base leading-7">
        <p>
          {order.statusLabel} · {order.total}
        </p>
        {order.specs && <p>{order.specs}</p>}
      </div>
      <div className="mt-6 flex flex-wrap justify-end gap-4">
        <Link to={ORDERS_ROUTES.detail(order.id)} className={primary ? btnPrimary : btnOutline}>
          {primary ? COPY.trackDetails : COPY.viewDetails}
        </Link>
      </div>
    </article>
  )
}

/** "طلباتك": current and past orders of the signed-in customer (RTL). */
export function OrdersPage() {
  const query = useOrders()

  if (query.isPending) return <PageLoading />
  if (query.isError) return <PageError error={query.error} onRetry={() => query.refetch()} />

  const current = query.data.filter((order) => order.isCurrent)
  const past = query.data.filter((order) => !order.isCurrent)

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 py-6 md:px-10 lg:px-16 xl:px-[100px]">
      <header>
        <h1 className="text-4xl leading-[1.45] font-bold text-foreground sm:text-[47px]">{COPY.heading}</h1>
        <p className="mt-6 text-base leading-[1.45] font-medium text-foreground">{COPY.intro}</p>
      </header>

      <div className="mt-8 space-y-6">
        {/* Custom requests (photos → review → quote) live here until the quote is accepted. */}
        <MyRequests />

        <Card label={COPY.current}>
          <h2 className="text-2xl leading-[1.45] font-bold">
            {COPY.current} · {current.length}
          </h2>
          {current.length === 0 ? (
            <p className="mt-6 text-base">{COPY.empty}</p>
          ) : (
            <div className="mt-6 space-y-10">
              {current.map((order, index) => (
                <OrderBlock key={order.id} order={order} primary={index === 0} />
              ))}
            </div>
          )}
        </Card>

        {past.map((order) => (
          <Card key={order.id}>
            <OrderBlock order={order} primary={false} />
          </Card>
        ))}
      </div>
    </div>
  )
}
