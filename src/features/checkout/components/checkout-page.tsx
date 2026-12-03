import { useId, useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router'
import { getErrorMessage, useCheckoutSummary, usePlaceOrder, type CheckoutAddressForm } from '@/api'
import { ORDERS_ROUTES } from '@/features/orders/routes'
import { PageError, PageLoading } from '@/shared/components/feedback/page-state'
import { Alert } from '@/shared/components/ui/alert'
import { FormField } from '@/shared/components/form/FormField'
import { Input } from '@/shared/components/ui/input'
import { cn } from '@/shared/lib/utils'
import {
  CHECKOUT_COPY as COPY,
  PAYMENT_METHODS,
  type PaymentMethodId,
} from '../constants/checkout'
import { CheckoutCard } from './checkout-card'
import { OrderSummary } from './order-summary'

/** Checkout: delivery address + payment method + order summary (RTL). */
export function CheckoutPage() {
  const { quoteId } = useParams()
  const navigate = useNavigate()
  const formId = useId()
  const summaryQuery = useCheckoutSummary(quoteId ?? null)
  const placeOrder = usePlaceOrder()
  const [method, setMethod] = useState<PaymentMethodId>('card')
  const [accepted, setAccepted] = useState(false)

  if (summaryQuery.isPending) return <PageLoading />
  if (summaryQuery.isError) return <PageError error={summaryQuery.error} onRetry={() => summaryQuery.refetch()} />
  const summary = summaryQuery.data

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (placeOrder.isPending || !quoteId) return
    const data = new FormData(event.currentTarget)
    const field = (name: string) => String(data.get(name) ?? '')
    const address: CheckoutAddressForm = {
      fullName: field('fullName'),
      phone: field('phone'),
      city: field('city'),
      district: field('district'),
      street: field('street'),
      notes: field('notes'),
    }
    try {
      const orderId = await placeOrder.mutateAsync({
        quoteId,
        address,
        expectedShippingFee: summary.shippingFeeRaw,
      })
      navigate(ORDERS_ROUTES.detail(orderId))
    } catch {
      // The error is shown below; the form keeps its values so the user can retry.
    }
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 py-6 md:px-10 lg:px-16 xl:px-[100px]">
      <header>
        <h1 className="text-4xl leading-[1.45] font-bold sm:text-[47px]">{COPY.heading}</h1>
        <p className="mt-6 text-base leading-[1.45] font-medium text-muted-foreground">
          {COPY.intro}
        </p>
      </header>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_390px] lg:gap-10">
        <form id={formId} onSubmit={handleSubmit} className="space-y-4 lg:order-1">
          <CheckoutCard step={1} title={COPY.address.title}>
            <FormField label={COPY.address.fullName} htmlFor="fullName">
              <Input id="fullName" name="fullName" autoComplete="name" required />
            </FormField>
            <FormField label={COPY.address.phone} htmlFor="phone">
              <Input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className="text-right" required />
            </FormField>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label={COPY.address.city} htmlFor="city">
                <Input id="city" name="city" autoComplete="address-level2" required />
              </FormField>
              <FormField label={COPY.address.district} htmlFor="district">
                <Input id="district" name="district" required />
              </FormField>
            </div>
            <FormField label={COPY.address.street} htmlFor="street">
              <Input id="street" name="street" autoComplete="street-address" required />
            </FormField>
            <FormField label={COPY.address.notes} htmlFor="notes">
              <Input id="notes" name="notes" />
            </FormField>
          </CheckoutCard>

          <CheckoutCard step={2} title={COPY.payment.title}>
            <div role="radiogroup" aria-label={COPY.payment.title} className="flex flex-wrap gap-2">
              {PAYMENT_METHODS.map((m) => (
                <label
                  key={m.id}
                  className={cn(
                    'cursor-pointer rounded-sm border px-4 py-2 text-sm font-bold transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ring',
                    method === m.id
                      ? 'border-highlight bg-brand text-brand-foreground'
                      : 'border-input hover:border-highlight',
                  )}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={m.id}
                    checked={method === m.id}
                    onChange={() => setMethod(m.id)}
                    className="sr-only"
                  />
                  {m.label}
                </label>
              ))}
            </div>

            {method === 'card' && (
              <>
                <FormField label={COPY.payment.cardNumber} htmlFor="cardNumber">
                  <Input id="cardNumber" name="cardNumber" inputMode="numeric" autoComplete="cc-number" placeholder="•••• •••• •••• ••••" dir="ltr" className="text-right" required />
                </FormField>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label={COPY.payment.expiry} htmlFor="expiry">
                    <Input id="expiry" name="expiry" inputMode="numeric" autoComplete="cc-exp" placeholder="MM / YY" dir="ltr" className="text-right" required />
                  </FormField>
                  <FormField label={COPY.payment.cvv} htmlFor="cvv">
                    <Input id="cvv" name="cvv" type="password" inputMode="numeric" autoComplete="cc-csc" placeholder="•••" maxLength={4} dir="ltr" className="text-right" required />
                  </FormField>
                </div>
              </>
            )}
            <p className="text-sm leading-6">{COPY.payment.cashNote}</p>
          </CheckoutCard>

          <label className="flex cursor-pointer items-start gap-3 text-sm font-bold">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="mt-1 size-4 accent-[#3b1d55] dark:accent-[#ffcc09]"
            />
            {COPY.terms}
          </label>

          {placeOrder.isError && <Alert variant="error">{getErrorMessage(placeOrder.error)}</Alert>}
        </form>

        <div className="lg:order-2">
          <OrderSummary formId={formId} summary={summary} canConfirm={accepted} pending={placeOrder.isPending} />
        </div>
      </div>
    </div>
  )
}
