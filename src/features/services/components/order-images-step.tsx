import { useState } from 'react'
import { ORDER_IMAGES_COPY as COPY } from '../constants/order-images'
import { orderImagesSchema } from '../schemas/order-images.schema'
import { useOrderDraftStore } from '../store/order-draft.store'
import { OrderFlowHeader } from './order-flow-header'
import { OrderImageUploader } from './order-image-uploader'
import { OrderStepNavigation } from './order-step-navigation'

/** Step 2 — images (Figma 535:1431). Files live in the shared draft, so they survive navigation. */
export function OrderImagesStep({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const images = useOrderDraftStore((state) => state.images)
  const setImages = useOrderDraftStore((state) => state.setImages)
  const [error, setError] = useState<string | null>(null)

  function handleNext() {
    const result = orderImagesSchema.safeParse({ images })
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? null)
      return
    }
    onNext()
  }

  return (
    <section>
      <OrderFlowHeader currentStep={2} />
      <h2 className="mt-6 text-3xl leading-[1.45] font-bold text-foreground sm:text-[33px]">{COPY.heading}</h2>
      <div className="mt-6">
        <OrderImageUploader
          files={images}
          error={error}
          onChange={(next) => {
            setError(null)
            setImages(next)
          }}
        />
      </div>
      <OrderStepNavigation onBack={onBack} onNext={handleNext} />
    </section>
  )
}
