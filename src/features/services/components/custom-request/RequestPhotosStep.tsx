import { useState } from 'react'
import { Card } from '@/shared/components/ui/card'
import { REQUEST_PHOTOS_COPY as COPY } from '../../constants/request-photos'
import { requestPhotosSchema } from '../../schemas/request-photos.schema'
import { useRequestDraftStore } from '../../store/request-draft.store'
import { RequestFlowHeader } from './RequestFlowHeader'
import { RequestPhotoUploader } from './RequestPhotoUploader'
import { RequestReviewProgress } from './RequestReviewProgress'
import { RequestStepNavigation } from './RequestStepNavigation'

interface RequestPhotosStepProps {
  onBack: () => void
  onNext: () => void
}

/**
 * Stage 2 — Images (Figma screen 02). The empty and "with image" frames are
 * two states of this one screen: previews simply appear under the dropzone.
 * Every change is written to the shared request draft, so nothing is lost
 * when the user leaves the stage and comes back.
 */
export function RequestPhotosStep({ onBack, onNext }: RequestPhotosStepProps) {
  const images = useRequestDraftStore((state) => state.photos.images)
  const updatePhotos = useRequestDraftStore((state) => state.updatePhotos)
  const [error, setError] = useState<string | null>(null)

  function handleChange(next: File[]) {
    setError(null)
    updatePhotos({ images: next })
  }

  function handleNext() {
    const result = requestPhotosSchema.safeParse({ images })
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? null)
      return
    }
    onNext()
  }

  return (
    <section dir="rtl" className="mx-auto w-full max-w-[1024px] space-y-8">
      <RequestFlowHeader />

      <RequestReviewProgress currentStep={2} />

      <Card className="max-w-[984px] rounded-none border-brand/15 p-5 shadow-none sm:p-10">
        <h2 className="text-2xl/8 font-bold">{COPY.heading}</h2>
        <p className="mt-3 text-base/7">{COPY.instructions}</p>

        <RequestPhotoUploader
          files={images}
          onChange={handleChange}
          error={error}
          className="mt-6"
        />

        <RequestStepNavigation onBack={onBack} onNext={handleNext} />
      </Card>
    </section>
  )
}
