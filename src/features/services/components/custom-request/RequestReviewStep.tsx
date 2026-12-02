import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Alert } from '@/shared/components/ui/alert'
import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import { REQUEST_REVIEW_COPY as COPY } from '../../constants/request-review'
import { useRequestDraftStore } from '../../store/request-draft.store'
import { saveDemoOrder } from '../../utils/demo-order.storage'
import { buildReviewSummary } from '../../utils/request-review.utils'
import { RequestReviewProgress } from './RequestReviewProgress'
import { RequestReviewSummary } from './RequestReviewSummary'

/**
 * Stage 5 — Review (Figma screen 05). Read-only summary of the shared draft.
 * "Save demo order" stores the summary in localStorage only: no upload, no
 * production order, no price, no payment.
 */
export function RequestReviewStep({
  onBack,
  onSaved,
}: {
  onBack: () => void
  /** Called with the local reference once the demo summary is saved. */
  onSaved: (reference: string) => void
}) {
  const type = useRequestDraftStore((state) => state.type)
  const photos = useRequestDraftStore((state) => state.photos)
  const measurements = useRequestDraftStore((state) => state.measurements)
  const specifications = useRequestDraftStore((state) => state.specifications)
  const [status, setStatus] = useState<'idle' | 'failed'>('idle')

  const summary = buildReviewSummary({
    type,
    measurements,
    specifications,
    frontImage: photos.images[0] ?? null,
  })

  function handleSave() {
    const reference = saveDemoOrder(summary)
    if (reference === null) {
      setStatus('failed')
      return
    }
    onSaved(reference)
  }

  return (
    <section dir="rtl" className="mx-auto w-full max-w-[1024px] space-y-8">
      <header className="space-y-4">
        <p className="text-sm">{COPY.intro}</p>
        <h1 className="text-balance text-4xl font-bold sm:text-[60px] sm:leading-[75px]">
          {COPY.heading}
        </h1>
        <p className="text-sm">{COPY.localOnly}</p>
      </header>

      <RequestReviewProgress currentStep={5} />

      <Card className="max-w-[984px] space-y-6 rounded-none border-brand/15 p-5 shadow-none sm:p-10">
        <h2 className="text-2xl/8 font-bold">{COPY.cardTitle}</h2>

        <RequestReviewSummary summary={summary} frontImage={photos.images[0] ?? null} />

        <div className="space-y-2 bg-primary/20 p-5 text-base/8">
          <p>{COPY.priceNote}</p>
          <p>{COPY.durationNote}</p>
        </div>

        <p className="text-sm/5">{COPY.privacyNote}</p>

        {status === 'failed' && <Alert variant="error">{COPY.saveFailed}</Alert>}

        <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="button"
            variant="ghost"
            onClick={onBack}
            className="h-12 text-base font-bold sm:w-[150px]"
          >
            {COPY.previous}
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            className="h-12 rounded-none bg-brand text-base font-bold text-white hover:bg-brand/90 sm:w-[215px]"
          >
            {COPY.save}
            <ArrowLeft aria-hidden="true" />
          </Button>
        </div>
      </Card>
    </section>
  )
}
