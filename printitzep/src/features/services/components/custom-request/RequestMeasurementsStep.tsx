import { useId, useState } from 'react'
import { ChevronDownIcon } from '@/shared/components/icons/ChevronDownIcon'
import { Card } from '@/shared/components/ui/card'
import { fieldClassName } from '@/shared/components/ui/fieldStyles'
import { cn } from '@/shared/lib/utils'
import {
  MEASUREMENT_UNIT_OPTIONS,
  REQUEST_MEASUREMENTS_COPY as COPY,
  measurementsAlertMessage,
} from '../../constants/request-measurements'
import {
  MAX_MEASUREMENT_NOTES_LENGTH,
  convertMeasurementsDraftUnit,
  isMeasurementsDraftValid,
  maxMeasurementInUnit,
  type MeasurementFieldKey,
  type MeasurementUnit,
  type RequestMeasurementsDraft,
} from '../../utils/request-measurements.utils'
import { MeasurementGuide } from './MeasurementGuide'
import { RequestFlowHeader } from './RequestFlowHeader'
import { RequestReviewProgress } from './RequestReviewProgress'
import { RequestStepNavigation } from './RequestStepNavigation'

interface RequestMeasurementsStepProps {
  draft: RequestMeasurementsDraft
  onChange: (draft: RequestMeasurementsDraft) => void
  /** Back to the Images stage. */
  onBack: () => void
  /** Called only after the three measurements validate. */
  onNext: () => void
}

/** Square, white controls of this screen (overrides the shared rounded look). */
const controlClass = cn(
  fieldClassName,
  'rounded-none border-brand/25 bg-white px-4 text-base/6',
  // The validation alert is the only error styling (no per-field error state).
  'aria-invalid:border-brand/25 aria-invalid:ring-0',
)

const DIMENSIONS: readonly { key: MeasurementFieldKey; label: string }[] = [
  { key: 'length', label: COPY.length },
  { key: 'width', label: COPY.width },
  { key: 'height', label: COPY.height },
]

function MeasurementUnitSelect({
  value,
  onChange,
}: {
  value: MeasurementUnit
  onChange: (unit: MeasurementUnit) => void
}) {
  const id = useId()
  return (
    <div className="space-y-3">
      <label htmlFor={id} className="block text-base/6">
        {COPY.unitLabel}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value as MeasurementUnit)}
          className={cn(controlClass, 'h-[50px] cursor-pointer appearance-none pl-10')}
        >
          {MEASUREMENT_UNIT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" />
      </div>
    </div>
  )
}

function MeasurementInput({
  label,
  unit,
  value,
  invalid,
  describedBy,
  onChange,
}: {
  label: string
  unit: MeasurementUnit
  value: string
  invalid: boolean
  describedBy?: string
  onChange: (value: string) => void
}) {
  const id = useId()
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-base/6">
        {`${label} (${unit})`}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        dir="ltr"
        value={value}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onChange={(event) => onChange(event.target.value)}
        className={cn(controlClass, 'h-12 text-right')}
      />
    </div>
  )
}

/**
 * Stage 3 — Measurements (Figma screen 03). The default and the validation
 * error frames are two states of this one screen: the alert simply appears
 * under the notes field after a failed "Next" and disappears once the three
 * measurements are valid. Fully controlled: the draft lives in the request
 * store, so it survives Previous / Next.
 */
export function RequestMeasurementsStep({
  draft,
  onChange,
  onBack,
  onNext,
}: RequestMeasurementsStepProps) {
  const alertId = useId()
  const notesId = useId()
  const [submitted, setSubmitted] = useState(false)

  const isValid = isMeasurementsDraftValid(draft)
  const showAlert = submitted && !isValid

  function handleNext() {
    if (!isValid) {
      setSubmitted(true)
      return
    }
    onNext()
  }

  return (
    <section dir="rtl" className="mx-auto w-full max-w-[1024px] space-y-8">
      <RequestFlowHeader />

      <RequestReviewProgress currentStep={3} />

      <Card className="max-w-[984px] rounded-none border-brand/15 p-5 shadow-none sm:p-10">
        <h2 className="text-2xl/8 font-bold">{COPY.heading}</h2>

        <div className="mt-4 grid gap-8 md:grid-cols-2">
          <MeasurementGuide />

          <div className="space-y-3">
            <MeasurementUnitSelect
              value={draft.unit}
              onChange={(unit) => onChange(convertMeasurementsDraftUnit(draft, unit))}
            />
            {DIMENSIONS.map(({ key, label }) => (
              <MeasurementInput
                key={key}
                label={label}
                unit={draft.unit}
                value={draft[key]}
                invalid={showAlert}
                describedBy={showAlert ? alertId : undefined}
                onChange={(value) => onChange({ ...draft, [key]: value })}
              />
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <label htmlFor={notesId} className="block text-base/6">
            {COPY.notesLabel}
          </label>
          <textarea
            id={notesId}
            value={draft.notes}
            maxLength={MAX_MEASUREMENT_NOTES_LENGTH}
            placeholder={COPY.notesPlaceholder}
            onChange={(event) => onChange({ ...draft, notes: event.target.value })}
            className={cn(
              controlClass,
              'h-[73.6px] min-h-12 resize-y p-3 placeholder:text-brand/50',
            )}
          />
        </div>

        {showAlert && (
          <p
            id={alertId}
            role="alert"
            className="mt-5 border-s-4 border-brand bg-primary/20 p-4 text-base/6"
          >
            {measurementsAlertMessage(maxMeasurementInUnit(draft.unit))}
          </p>
        )}

        <RequestStepNavigation onBack={onBack} onNext={handleNext} />
      </Card>
    </section>
  )
}
