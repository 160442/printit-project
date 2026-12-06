import { useId, useState } from 'react'
import { Alert } from '@/shared/components/ui/alert'
import {
  COLOR_OPTIONS,
  MATERIAL_OPTIONS,
  ORDER_MATERIAL_COPY as COPY,
} from '../constants/order-material'
import { useOrderDraftStore } from '../store/order-draft.store'
import { ColorOptionButton } from './color-option-button'
import { MaterialOptionCard } from './material-option-card'
import { OrderFlowHeader } from './order-flow-header'
import { OrderStepNavigation } from './order-step-navigation'

/** Step 4 — material & colour (Figma 535:1762). Both are required single selections. */
export function OrderMaterialStep({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const { material, color } = useOrderDraftStore((state) => state.specifications)
  const setSpecifications = useOrderDraftStore((state) => state.setSpecifications)
  const materialName = useId()
  const colorName = useId()
  const materialHeadingId = useId()
  const colorHeadingId = useId()
  const [showError, setShowError] = useState(false)

  function handleNext() {
    if (!material || !color) {
      setShowError(true)
      return
    }
    onNext()
  }

  return (
    <section>
      <OrderFlowHeader currentStep={4} />

      <h2 id={materialHeadingId} className="mt-6 text-3xl leading-[1.45] font-bold text-foreground sm:text-[33px]">
        {COPY.materialHeading}
      </h2>
      <div role="radiogroup" aria-labelledby={materialHeadingId} className="mx-auto mt-[70px] grid max-w-[1128px] gap-6 md:grid-cols-3">
        {MATERIAL_OPTIONS.map((option) => (
          <MaterialOptionCard
            key={option.value}
            name={materialName}
            {...option}
            checked={material === option.value}
            onSelect={() => setSpecifications({ material: option.value })}
          />
        ))}
      </div>

      <h2 id={colorHeadingId} className="mt-16 text-3xl leading-[1.45] font-bold text-foreground sm:text-[33px]">
        {COPY.colorHeading}
      </h2>
      <div role="radiogroup" aria-labelledby={colorHeadingId} className="mx-auto mt-[70px] flex max-w-[897px] flex-wrap justify-center gap-6">
        {COLOR_OPTIONS.map((option) => (
          <ColorOptionButton
            key={option.value}
            name={colorName}
            {...option}
            checked={color === option.value}
            onSelect={() => setSpecifications({ color: option.value })}
          />
        ))}
      </div>

      {showError && (!material || !color) && (
        <Alert variant="error" className="mt-6">
          {COPY.required}
        </Alert>
      )}

      <OrderStepNavigation onBack={onBack} onNext={handleNext} />
    </section>
  )
}
