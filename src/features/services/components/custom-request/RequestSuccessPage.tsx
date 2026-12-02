import { ArrowLeftIcon } from '@/shared/components/icons/ArrowLeftIcon'
import { CheckmarkIcon } from '@/shared/components/icons/CheckmarkIcon'
import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import { REQUEST_SUCCESS_COPY as COPY } from '../../constants/request-success'
import { RequestFlowHeader } from './RequestFlowHeader'
import { RequestReviewProgress } from './RequestReviewProgress'

interface RequestSuccessPageProps {
  /** Local reference generated when the demo summary was saved (e.g. `LOCAL-388934`). */
  reference: string
  /** Starts a fresh request flow. Never submits or pays anything. */
  onStartNew: () => void
}

/**
 * Stage 6 — Request Success (Figma screen 10). Confirms that a demo summary was
 * saved on this device; it is not a production-order or payment confirmation.
 */
export function RequestSuccessPage({ reference, onStartNew }: RequestSuccessPageProps) {
  return (
    <section dir="rtl" className="mx-auto w-full max-w-[1024px] space-y-8">
      <RequestFlowHeader />

      <RequestReviewProgress currentStep={5} />

      <Card className="max-w-[984px] items-center rounded-none border-brand/15 p-5 text-center shadow-none sm:min-h-[473px] sm:justify-center sm:p-10">
        <div className="flex w-full max-w-[902.4px] flex-col items-center">
          <div
            className="flex size-16 items-center justify-center rounded-full bg-primary text-brand"
            aria-hidden="true"
          >
            <CheckmarkIcon className="size-5" />
          </div>

          <h2 className="mt-6 text-balance text-2xl/8 font-bold sm:text-[30px]/9 sm:whitespace-nowrap">
            {COPY.heading}
          </h2>

          <div className="mt-5 text-base/8">
            <p>{COPY.savedLocally}</p>
            <p>{COPY.notSubmitted}</p>
          </div>

          <p
            dir="ltr"
            aria-label={COPY.referenceLabel}
            className="mt-5 text-base/6 font-bold"
          >
            {reference}
          </p>

          <Button
            type="button"
            onClick={onStartNew}
            className="mt-7 min-h-12 gap-3 rounded-none bg-brand px-6 py-3 text-base/6 font-bold text-white hover:bg-brand/90"
          >
            {COPY.startNew}
            <ArrowLeftIcon className="size-5 rtl:rotate-0 ltr:rotate-180" />
          </Button>
        </div>
      </Card>
    </section>
  )
}
