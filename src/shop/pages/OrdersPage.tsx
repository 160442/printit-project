import { ClipboardList } from 'lucide-react'
import { Navigate, useLocation } from 'react-router'
import { env } from '@/shared/lib/env'
import { MyRequests } from '@/shop/features/quote/components/MyRequests'
import { Container } from '@/shop/shared/components/layout'
import { Reveal } from '@/shop/shared/components/motion/Reveal'
import { useAuthStore, useLogout } from '@/features/auth'
import { OrderRow, isClosedOrder, useOrders } from '@/shop/features/orders'
import { EmptyState } from '@/shop/shared/components/ui/empty-state'
import { Skeleton } from '@/shop/shared/components/ui/skeleton'
import { demoUser } from '@/shop/shared/mocks/data'
import { toWesternDigits } from '@/shop/shared/lib/validation'

const panel = 'pi-card p-5 sm:p-7'
const outline = 'pi-btn pi-btn-outline btn-effect--sweep'
const solid = 'pi-btn pi-btn-solid btn-effect--stingray'

/** +966 5X XXX 4821: enough to recognise the number, never the whole of it. */
function maskPhone(phone: string): string {
  let digits = toWesternDigits(phone).replace(/\D/g, '')
  if (digits.startsWith('00')) digits = digits.slice(2)
  else if (digits.startsWith('0')) digits = `963${digits.slice(1)}`
  if (digits.length < 8) return ''
  return `+${digits.slice(0, 3)} ${digits.charAt(3)}X XXX ${digits.slice(-4)}`
}

export function OrdersPage() {
  const user = useAuthStore((state) => state.user)
  const isInitializing = useAuthStore((state) => state.isInitializing)
  const logout = useLogout()
  const location = useLocation()
  // Mock mode: show the demo account until a real session exists.
  const account = user ? { name: user.fullName, phone: user.phone } : demoUser
  const { data: orders = [], isLoading } = useOrders()

  const current = orders.filter((order) => !isClosedOrder(order))
  const past = orders.filter(isClosedOrder)
  const phone = account.phone ? maskPhone(account.phone) : ''

  // With the real backend, orders need a signed-in customer.
  if (!env.useMockApi && !user) {
    return isInitializing ? null : <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <div>
      <Container className="pt-10 pb-16 sm:pt-14 sm:pb-24">
        <h1 className="text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">طلباتك</h1>
        <p className="mt-3 text-xs text-muted-foreground">من أول فكرة، لحد ما توصلك القطعة.</p>

        <div className="mt-8 space-y-5">
          <Reveal as="section" className={panel}>
            <h2 className="text-base font-bold text-foreground">
              {account.name}
              {phone && (
                <>
                  {' · '}
                  <bdi dir="ltr">{phone}</bdi>
                </>
              )}
            </h2>
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <button type="button" className={outline}>
                عناوين التوصيل
              </button>
              <button type="button" className={outline}>
                المفضلة
              </button>
              <span aria-current="page" className={solid}>
                طلباتي
              </span>
              {user && (
                <button type="button" onClick={logout} className={outline}>
                  تسجيل الخروج
                </button>
              )}
            </div>
          </Reveal>

          {!env.useMockApi && <MyRequests />}

          <Reveal as="section" index={1} className={panel}>
            <h2 id="current-orders" className="text-lg font-bold text-foreground">
              الطلبات الحالية · {current.length}
            </h2>
            {isLoading ? (
              <div className="mt-6 space-y-4">
                {[0, 1].map((i) => (
                  <Skeleton key={i} className="h-24 w-full" />
                ))}
              </div>
            ) : current.length === 0 ? (
              <EmptyState
                icon={<ClipboardList className="size-7" />}
                title="ما عندك طلبات حالية"
                description="أول طلب لك على بُعد خطوات قليلة."
                actionLabel="تصفّح المكتبة"
                actionTo="/products"
              />
            ) : (
              <div className="mt-6 space-y-9">
                {current.map((order) => (
                  <OrderRow key={order.id} order={order} />
                ))}
              </div>
            )}
          </Reveal>

          {past.length > 0 && (
            <Reveal as="section" index={2} className={panel}>
              <h2 id="past-orders" className="sr-only">
                الطلبات السابقة
              </h2>
              <div className="space-y-9">
                {past.map((order) => (
                  <OrderRow key={order.id} order={order} />
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </Container>
    </div>
  )
}
