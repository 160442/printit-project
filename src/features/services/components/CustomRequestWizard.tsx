import { useEffect } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { SERVICES_ROUTES } from '../routes'
import { useRequestDraftStore } from '../store/request-draft.store'
import type { CustomRequestType } from '../types/custom-request.types'
import { RequestMeasurementsStep } from './custom-request/RequestMeasurementsStep'
import { RequestPhotosStep } from './custom-request/RequestPhotosStep'
import { RequestReviewStep } from './custom-request/RequestReviewStep'
import { RequestSuccessPage } from './custom-request/RequestSuccessPage'
import { RequestSpecificationsStep } from './custom-request/RequestSpecificationsStep'

/**
 * Custom part request wizard. Every stage ships its own header and five-step
 * indicator (Figma screens 02–05); all stage data lives in the shared request
 * draft store.
 */
export function CustomRequestWizard({ type }: { type: CustomRequestType }) {
  const navigate = useNavigate()
  const draftType = useRequestDraftStore((state) => state.type)
  const step = useRequestDraftStore((state) => state.step)
  const startRequest = useRequestDraftStore((state) => state.startRequest)
  const goToStep = useRequestDraftStore((state) => state.goToStep)
  const reference = useRequestDraftStore((state) => state.reference)
  const completeRequest = useRequestDraftStore((state) => state.completeRequest)
  const resetDraft = useRequestDraftStore((state) => state.resetDraft)
  const measurements = useRequestDraftStore((state) => state.measurements)
  const specifications = useRequestDraftStore((state) => state.specifications)
  const updateMeasurements = useRequestDraftStore((state) => state.updateMeasurements)
  const updateSpecifications = useRequestDraftStore((state) => state.updateSpecifications)

  useEffect(() => {
    startRequest(type)
  }, [type, startRequest])

  // The draft is for another request type until `startRequest` has run.
  if (draftType !== type) return null

  switch (step) {
    case 'photos':
      return (
        <RequestPhotosStep
          onBack={() => navigate(SERVICES_ROUTES.root)}
          onNext={() => goToStep('measurements')}
        />
      )
    case 'measurements':
      return (
        <RequestMeasurementsStep
          draft={measurements}
          onChange={updateMeasurements}
          onBack={() => goToStep('photos')}
          onNext={() => goToStep('specifications')}
        />
      )
    case 'specifications':
      return (
        <RequestSpecificationsStep
          values={specifications}
          onChange={updateSpecifications}
          onBack={() => goToStep('measurements')}
          onNext={() => goToStep('review')}
        />
      )
    case 'review':
      return (
        <RequestReviewStep
          onBack={() => goToStep('specifications')}
          onSaved={completeRequest}
        />
      )
    case 'success':
      // Without a saved summary there is nothing to confirm; fall back to the start.
      if (!reference) return <Navigate to={SERVICES_ROUTES.root} replace />
      return (
        <RequestSuccessPage
          reference={reference}
          onStartNew={() => {
            navigate(SERVICES_ROUTES.root)
            resetDraft()
          }}
        />
      )
  }
}
