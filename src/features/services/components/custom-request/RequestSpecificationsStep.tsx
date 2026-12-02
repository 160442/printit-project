import { useId } from 'react'
import { Card } from '@/shared/components/ui/card'
import {
  COLOR_OPTIONS,
  MATERIAL_OPTIONS,
  REQUEST_SPECIFICATIONS_COPY as COPY,
} from '../../constants/request-specifications'
import type { RequestSpecificationsValues } from '../../types/request-specifications.types'
import { ColorOptionButton } from './ColorOptionButton'
import { MaterialOptionCard } from './MaterialOptionCard'
import { RequestFlowHeader } from './RequestFlowHeader'
import { RequestReviewProgress } from './RequestReviewProgress'
import { RequestStepNavigation } from './RequestStepNavigation'

export interface RequestSpecificationsStepProps {
  /** Current selections (owned by the shared request draft store). */
  values: RequestSpecificationsValues
  /** Receives only the field that changed. */
  onChange: (patch: Partial<RequestSpecificationsValues>) => void
  /** Back to Stage 3 (Measurements). */
  onBack: () => void
  /** Go to Stage 5 (Review). Both choices always have a value, so no validation is needed. */
  onNext: () => void
}

/**
 * Stage 4 — Material & Color (Figma screen 04). The two Figma frames (hard /
 * flexible selected) are states of this one screen. Fully controlled; material
 * and colour are independent single selections.
 */
export function RequestSpecificationsStep({
  values,
  onChange,
  onBack,
  onNext,
}: RequestSpecificationsStepProps) {
  const materialName = useId()
  const colorName = useId()
  const materialHeadingId = useId()
  const colorHeadingId = useId()

  return (
    <section dir="rtl" className="mx-auto w-full max-w-[1024px] space-y-8">
      <RequestFlowHeader />

      <RequestReviewProgress currentStep={4} />

      <Card className="max-w-[984px] rounded-none border-brand/15 p-5 shadow-none sm:p-10">
        <h2 id={materialHeadingId} className="text-2xl/8 font-bold">
          {COPY.materialHeading}
        </h2>

        <div
          role="radiogroup"
          aria-labelledby={materialHeadingId}
          className="mt-6 grid gap-4 md:grid-cols-3"
        >
          {MATERIAL_OPTIONS.map(({ value, label, description }) => (
            <MaterialOptionCard
              key={value}
              name={materialName}
              value={value}
              label={label}
              description={description}
              checked={values.material === value}
              onSelect={() => onChange({ material: value })}
            />
          ))}
        </div>

        <h3 id={colorHeadingId} className="pt-8 text-lg/7 font-bold">
          {COPY.colorHeading}
        </h3>

        <div
          role="radiogroup"
          aria-labelledby={colorHeadingId}
          className="flex flex-wrap gap-4 pt-4"
        >
          {COLOR_OPTIONS.map(({ value, label, swatch }) => (
            <ColorOptionButton
              key={value}
              name={colorName}
              value={value}
              label={label}
              swatch={swatch}
              checked={values.color === value}
              onSelect={() => onChange({ color: value })}
            />
          ))}
        </div>

        <p role="note" className="mt-7 bg-[#F2F4FA] p-4 text-sm/7 text-brand">
          {COPY.notice}
        </p>

        <RequestStepNavigation onBack={onBack} onNext={onNext} />
      </Card>
    </section>
  )
}
