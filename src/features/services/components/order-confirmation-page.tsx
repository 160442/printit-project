import { Link } from 'react-router'
import { ORDERS_ROUTES } from '@/features/orders/routes'
import patternImage from '@/assets/pattern.svg'
import { ArrowLeftIcon } from '@/shared/components/icons/arrow-left-icon'
import { CheckmarkIcon } from '@/shared/components/icons/checkmark-icon'
import { Button } from '@/shared/components/ui/button'
import { ORDER_CONFIRMATION_COPY as COPY } from '../constants/order-confirmation'

/** Confirmation screen (Figma 558:9975): a dedicated page, not a toast or a list. */
export function OrderConfirmationPage({
  reference,
  onStartNew,
}: {
  reference: string
  onStartNew: () => void
}) {
  return (
    <section
      dir="rtl"
      className="flex min-h-[calc(100vh-3rem)] items-center justify-center bg-[#f2f4fa] bg-cover bg-center px-5 py-16"
      style={{ backgroundImage: `url(${patternImage})` }}
    >
      <div className="flex min-h-80 w-full max-w-[984px] flex-col items-center rounded-3xl border-[0.8px] border-[rgba(59,29,85,0.15)] bg-white p-10 text-center">
        <div
          className="flex size-16 items-center justify-center rounded-full bg-[#ffcc09] text-brand"
          aria-hidden="true"
        >
          <CheckmarkIcon className="size-5" />
        </div>

        <h2 className="mt-6 text-balance text-2xl/9 font-bold text-brand sm:text-[30px]/9">{COPY.heading}</h2>

        <div className="mt-5 text-base/8 text-brand">
          <p>{COPY.submitted}</p>
          <p>
            {COPY.trackingPrefix}{' '}
            <Link to={ORDERS_ROUTES.root} className="font-bold underline underline-offset-4">
              {COPY.trackingLink}
            </Link>
            .
          </p>
        </div>

        <p dir="ltr" aria-label={COPY.referenceLabel} className="mt-5 text-base/6 font-bold break-all text-brand">
          {reference}
        </p>

        <Button
          type="button"
          onClick={onStartNew}
          className="mt-7 h-12 w-[181px] gap-3 rounded-lg bg-brand px-6 text-base font-bold text-white hover:bg-brand/90"
        >
          {COPY.startNew}
          <ArrowLeftIcon className="size-5 rtl:rotate-0 ltr:rotate-180" />
        </Button>
      </div>
    </section>
  )
}
