import { useId, useState } from 'react'
import { fieldClassName } from '@/shared/components/ui/fieldStyles'
import { cn } from '@/shared/lib/utils'
import chevronDown from '../assets/icon-chevron-down.svg'
import {
  MEASUREMENT_UNIT_OPTIONS,
  ORDER_MEASUREMENTS_COPY as COPY,
  measurementPlaceholder,
  measurementsAlertMessage,
} from '../constants/order-measurements'
import {
  MAX_MEASUREMENT_NOTES_LENGTH,
  convertMeasurementsDraftUnit,
  isMeasurementsDraftValid,
  maxMeasurementInUnit,
  type MeasurementFieldKey,
  type MeasurementUnit,
  type OrderMeasurementsDraft,
} from '../utils/order-measurements.utils'
import { MeasurementGuide } from './measurement-guide'
import { OrderFlowHeader } from './order-flow-header'
import { OrderStepNavigation } from './order-step-navigation'

interface OrderMeasurementsStepProps {
  draft: OrderMeasurementsDraft
  onChange: (draft: OrderMeasurementsDraft) => void
  onBack: () => void
  onNext: () => void
}

const control = cn(
  fieldClassName,
  'rounded-sm border-[#a49ea9] dark:border-border bg-[#f2f4fa] dark:bg-muted px-4 text-[13px] text-foreground placeholder:text-[#6f5d7f] dark:placeholder:text-muted-foreground',
  'aria-invalid:border-destructive aria-invalid:ring-0',
)

const DIMENSIONS: readonly { key: MeasurementFieldKey; label: string }[] = [
  { key: 'length', label: COPY.length },
  { key: 'width', label: COPY.width },
  { key: 'height', label: COPY.height },
]

/** Step 3 — measurements (Figma 535:1584). The unit selector decides the unit of all dimensions. */
export function OrderMeasurementsStep({ draft, onChange, onBack, onNext }: OrderMeasurementsStepProps) {
  const alertId = useId()
  const unitId = useId()
  const notesId = useId()
  const [submitted, setSubmitted] = useState(false)
  const showAlert = submitted && !isMeasurementsDraftValid(draft)

  function handleNext() {
    if (!isMeasurementsDraftValid(draft)) {
      setSubmitted(true)
      return
    }
    onNext()
  }

  return (
    <section>
      <OrderFlowHeader currentStep={3} />
      <h2 className="mt-6 text-3xl leading-[1.45] font-bold text-foreground sm:text-[33px]">{COPY.heading}</h2>

      <div className="mt-6 rounded-sm bg-card p-5 sm:p-10">
        <div className="grid gap-8 md:grid-cols-[minmax(0,330px)_1fr]">
          <MeasurementGuide />

          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor={unitId} className="block text-[13px] font-medium text-foreground">
                {COPY.unitLabel}
              </label>
              <div className="relative">
                <select
                  id={unitId}
                  value={draft.unit}
                  onChange={(event) =>
                    onChange(convertMeasurementsDraftUnit(draft, event.target.value as MeasurementUnit))
                  }
                  className={cn(control, 'h-10 w-full cursor-pointer appearance-none pl-10')}
                >
                  {MEASUREMENT_UNIT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <img
                  src={chevronDown}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2"
                />
              </div>
            </div>

            {DIMENSIONS.map(({ key, label }) => (
              <DimensionInput
                key={key}
                label={label}
                placeholder={measurementPlaceholder(label, draft.unit)}
                value={draft[key]}
                invalid={showAlert}
                describedBy={showAlert ? alertId : undefined}
                onChange={(value) => onChange({ ...draft, [key]: value })}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <label htmlFor={notesId} className="block text-[13px] font-medium text-foreground">
            {COPY.notesLabel}
          </label>
          <textarea
            id={notesId}
            value={draft.notes}
            maxLength={MAX_MEASUREMENT_NOTES_LENGTH}
            placeholder={COPY.notesPlaceholder}
            onChange={(event) => onChange({ ...draft, notes: event.target.value })}
            className={cn(control, 'min-h-20 resize-y py-3')}
          />
        </div>

        {showAlert && (
          <p id={alertId} role="alert" className="mt-5 border-s-4 border-highlight bg-primary/20 p-4 text-base/6 text-foreground">
            {measurementsAlertMessage(maxMeasurementInUnit(draft.unit), draft.unit)}
          </p>
        )}
      </div>

      <OrderStepNavigation onBack={onBack} onNext={handleNext} />
    </section>
  )
}

function DimensionInput({
  label,
  placeholder,
  value,
  invalid,
  describedBy,
  onChange,
}: {
  label: string
  placeholder: string
  value: string
  invalid: boolean
  describedBy?: string
  onChange: (value: string) => void
}) {
  const id = useId()
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-[13px] font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onChange={(event) => {
          const sanitized = event.target.value
            .replace(/[^0-9.]/g, '')
            .replace(/(\..*)\./g, '$1')
          onChange(sanitized)
        }}
        className={cn(control, 'h-10 w-full')}
      />
    </div>
  )
}
