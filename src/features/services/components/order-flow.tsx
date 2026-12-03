import { useEffect } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { SERVICES_ROUTES } from '../routes'
import { useOrderDraftStore } from '../store/order-draft.store'
import type { CustomRequestType } from '../types/custom-request.types'
import { OrderConfirmationPage } from './order-confirmation-page'
import { OrderImagesStep } from './order-images-step'
import { OrderMaterialStep } from './order-material-step'
import { OrderMeasurementsStep } from './order-measurements-step'
import { OrderPageShell } from './order-page-shell'
import { OrderReviewStep } from './order-review-step'

/** Steps 2–5 and the confirmation of the order flow; all data lives in the shared draft store. */
export function OrderFlow({ type }: { type: CustomRequestType }) {
  const navigate = useNavigate()
  const draftType = useOrderDraftStore((state) => state.type)
  const step = useOrderDraftStore((state) => state.step)
  const reference = useOrderDraftStore((state) => state.reference)
  const measurements = useOrderDraftStore((state) => state.measurements)
  const startOrder = useOrderDraftStore((state) => state.startOrder)
  const goToStep = useOrderDraftStore((state) => state.goToStep)
  const setMeasurements = useOrderDraftStore((state) => state.setMeasurements)
  const completeOrder = useOrderDraftStore((state) => state.completeOrder)
  const resetOrder = useOrderDraftStore((state) => state.resetOrder)

  useEffect(() => {
    startOrder(type)
  }, [type, startOrder])

  // The draft belongs to another type until `startOrder` has run.
  if (draftType !== type) return null

  switch (step) {
    case 'images':
      return (
        <OrderPageShell>
          <OrderImagesStep
            onBack={() => navigate(SERVICES_ROUTES.newOrder)}
            onNext={() => goToStep('measurements')}
          />
        </OrderPageShell>
      )
    case 'measurements':
      return (
        <OrderPageShell>
          <OrderMeasurementsStep
            draft={measurements}
            onChange={setMeasurements}
            onBack={() => goToStep('images')}
            onNext={() => goToStep('material')}
          />
        </OrderPageShell>
      )
    case 'material':
      return (
        <OrderPageShell>
          <OrderMaterialStep onBack={() => goToStep('measurements')} onNext={() => goToStep('review')} />
        </OrderPageShell>
      )
    case 'review':
      return (
        <OrderPageShell>
          <OrderReviewStep onBack={() => goToStep('material')} onSubmitted={completeOrder} />
        </OrderPageShell>
      )
    case 'confirmation':
      if (!reference) return <Navigate to={SERVICES_ROUTES.newOrder} replace />
      return (
        <OrderConfirmationPage
          reference={reference}
          onStartNew={() => {
            navigate(SERVICES_ROUTES.newOrder)
            resetOrder()
          }}
        />
      )
  }
}
