import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { getErrorText, toApiError } from '@/api/errors'
import { ROUTES } from '@/shared/lib/routes'
import { Alert } from '@/shared/components/ui/alert'
import { ORDER_FLOW_COPY } from '../constants/order-steps'
import { ORDER_REVIEW_COPY as COPY } from '../constants/order-review'
import { useCreateCustomRequest } from '../hooks/use-custom-requests'
import { useOrderDraftStore } from '../store/order-draft.store'
import { buildCustomRequestInput } from '../utils/build-custom-request-input'
import { buildOrderReviewSummary } from '../utils/order-review.utils'
import { OrderFlowHeader } from './order-flow-header'
import { OrderReviewSummary } from './order-review-summary'
import { OrderStepNavigation } from './order-step-navigation'

/** Step 5 — review (Figma 552:1380). Submits through the existing create-request mutation. */
export function OrderReviewStep({
  onBack,
  onSubmitted,
}: {
  onBack: () => void
  onSubmitted: (reference: string) => void
}) {
  const type = useOrderDraftStore((state) => state.type)
  const images = useOrderDraftStore((state) => state.images)
  const measurements = useOrderDraftStore((state) => state.measurements)
  const specifications = useOrderDraftStore((state) => state.specifications)
  const createRequest = useCreateCustomRequest()
  const [failure, setFailure] = useState<string | null>(null)
  const navigate = useNavigate()
  const location = useLocation()

  const summary = buildOrderReviewSummary({ type, measurements, specifications })

  async function handleSubmit() {
    if (createRequest.isPending) return
    setFailure(null)
    try {
      const created = await createRequest.mutateAsync(
        buildCustomRequestInput({ type, images, measurements, specifications }),
      )
      onSubmitted(created.id)
    } catch (error) {
      // The draft stays in memory: after signing in the customer lands back on this step.
      if (toApiError(error).status === 401) {
        navigate(ROUTES.login, { state: { from: location } })
        return
      }
      setFailure(`${COPY.submitFailed} (${getErrorText(error)})`)
    }
  }

  return (
    <section>
      <OrderFlowHeader currentStep={5} />
      <h2 className="mt-6 text-3xl leading-[1.45] font-bold text-foreground sm:text-[33px]">{COPY.heading}</h2>

      <div className="mt-6">
        <OrderReviewSummary summary={summary} images={images} />
      </div>

      {failure && (
        <Alert variant="error" className="mt-6">
          {failure}
        </Alert>
      )}

      <OrderStepNavigation
        onBack={onBack}
        onNext={handleSubmit}
        nextLabel={createRequest.isPending ? 'جاري إرسال الطلب…' : ORDER_FLOW_COPY.submit}
        disabled={createRequest.isPending}
      />
    </section>
  )
}
