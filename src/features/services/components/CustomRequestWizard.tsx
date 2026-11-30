import { useEffect } from 'react'
import { Card } from '@/shared/components/ui/card'
import { useServicesTranslation } from '../hooks/use-services-translation'
import { useRequestDraftStore } from '../store/request-draft.store'
import type { CustomRequestType } from '../types/custom-request.types'
import { RequestPhotosStep } from './custom-request/RequestPhotosStep'
import { RequestMeasurementsStep } from './custom-request/RequestMeasurementsStep'
import { RequestSpecificationsStep } from './custom-request/RequestSpecificationsStep'
import { RequestStepPlaceholder } from './custom-request/RequestStepPlaceholder'
import { RequestStepsSidebar } from './custom-request/RequestStepsSidebar'

/**
 * Custom part request wizard: the stages sidebar next to the active stage.
 * All stage data lives in the shared request draft store.
 */
export function CustomRequestWizard({ type }: { type: CustomRequestType }) {
  const { t } = useServicesTranslation()
  const draftType = useRequestDraftStore((state) => state.type)
  const step = useRequestDraftStore((state) => state.step)
  const startRequest = useRequestDraftStore((state) => state.startRequest)
  const goToStep = useRequestDraftStore((state) => state.goToStep)
  const measurements = useRequestDraftStore((state) => state.measurements)
  const specifications = useRequestDraftStore((state) => state.specifications)
  const updateMeasurements = useRequestDraftStore((state) => state.updateMeasurements)
  const updateSpecifications = useRequestDraftStore((state) => state.updateSpecifications)

  useEffect(() => {
    startRequest(type)
  }, [type, startRequest])

  // The draft is for another request type until `startRequest` has run.
  if (draftType !== type) return null

  // Stage 4 ships its own heading and progress stepper (Figma screen 04).
  if (step === 'specifications') {
    return (
      <RequestSpecificationsStep
        values={specifications}
        onChange={updateSpecifications}
        onBack={() => goToStep('measurements')}
        onNext={() => goToStep('review')}
      />
    )
  }

  return (
    <div className="space-y-8">
      <h1 className="text-balance text-3xl font-extrabold sm:text-4xl">
        {t.wizard.headings[step]}
      </h1>

      <div className="grid items-start gap-4 lg:grid-cols-[18.5rem_minmax(0,1fr)]">
        <RequestStepsSidebar current={step} onNavigate={goToStep} />

        <Card className="p-6 sm:p-8">
          {step === 'photos' && <RequestPhotosStep />}
          {step === 'measurements' && (
            <RequestMeasurementsStep
              draft={measurements}
              onChange={updateMeasurements}
              onBack={() => goToStep('photos')}
              onNext={() => goToStep('specifications')}
            />
          )}
          {step === 'review' && (
            <RequestStepPlaceholder onBack={() => goToStep('specifications')} />
          )}
        </Card>
      </div>
    </div>
  )
}
