import { useId, useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { Card } from '@/shared/components/ui/card'
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import { Select } from '@/shared/components/ui/select'
import { Textarea } from '@/shared/components/ui/textarea'
import { cn } from '@/shared/lib/utils'
import {
  DEFAULT_REQUEST_COLOR_OPTIONS,
  REQUEST_SPECIFICATIONS_COPY as COPY,
  USAGE_CONDITION_OPTIONS,
} from '../../constants/request-specifications'
import type { UsageCondition } from '../../types/custom-request-flow.types'
import type {
  RecommendedMaterial,
  RequestColorOption,
  RequestSpecificationsValues,
} from '../../types/request-specifications.types'
import { validateRequestSpecifications } from '../../utils/request-specifications.validation'
import { RequestProgressStepper } from './RequestProgressStepper'

/** Position of "Usage & Material" in the Figma stepper. */
const CURRENT_STEP = 3

export interface RequestSpecificationsStepProps {
  /** Current draft values (owned by the shared request form, not by this step). */
  values: RequestSpecificationsValues
  /** Receives only the fields that changed; write them into the shared draft. */
  onChange: (patch: Partial<RequestSpecificationsValues>) => void
  /** Back to Stage 3 (Measurements). Values are already in the shared draft. */
  onBack: () => void
  /** Called only after Stage 4 validation passes; go to Stage 5 (Review). */
  onNext: () => void
  /** Preliminary material from the backend / flow. `null` shows a neutral state. */
  recommendedMaterial?: RecommendedMaterial | null
  /** Overrides the default colour list. */
  colorOptions?: readonly RequestColorOption[]
}

/**
 * Stage 4 — Usage & Material (Figma screen 04, node 2:14).
 *
 * A controlled step: it holds no draft state of its own, so navigating away
 * and back never loses data. The only local state is whether validation
 * errors are already visible.
 */
export function RequestSpecificationsStep({
  values,
  onChange,
  onBack,
  onNext,
  recommendedMaterial = null,
  colorOptions = DEFAULT_REQUEST_COLOR_OPTIONS,
}: RequestSpecificationsStepProps) {
  const ids = {
    usage: useId(),
    quantity: useId(),
    color: useId(),
    usageError: useId(),
    quantityError: useId(),
    conditionsError: useId(),
    colorError: useId(),
    material: useId(),
    safety: useId(),
  }
  const quantityRef = useRef<HTMLInputElement>(null)
  const [showErrors, setShowErrors] = useState(false)

  const errors = showErrors ? validateRequestSpecifications(values) : {}

  // Keep a colour restored from an earlier draft selectable even if it is not
  // part of the current option list.
  const selectableColors =
    values.colorPreference &&
    !colorOptions.some((option) => option.value === values.colorPreference)
      ? [
          ...colorOptions,
          { value: values.colorPreference, label: values.colorPreference },
        ]
      : colorOptions

  function toggleCondition(condition: UsageCondition, checked: boolean) {
    const next = checked
      ? [...values.usageConditions, condition]
      : values.usageConditions.filter((item) => item !== condition)
    onChange({ usageConditions: next })
  }

  function handleNext() {
    const found = validateRequestSpecifications(values)
    if (Object.keys(found).length > 0) {
      setShowErrors(true)
      if (found.quantity) quantityRef.current?.focus()
      return
    }
    onNext()
  }

  return (
    <section dir="rtl" className="space-y-8">
      <h1 className="text-balance text-3xl font-extrabold sm:text-4xl">
        {COPY.heading}
      </h1>

      <div className="grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start">
        <RequestProgressStepper currentStep={CURRENT_STEP} />

        <Card className="space-y-6 p-5 sm:p-8">
          <div className="space-y-2">
            <Label htmlFor={ids.usage} className="text-sm">
              {COPY.usageLabel}
            </Label>
            <Textarea
              id={ids.usage}
              rows={2}
              className="min-h-14"
              placeholder={COPY.usagePlaceholder}
              value={values.usageContext}
              onChange={(event) => onChange({ usageContext: event.target.value })}
              aria-invalid={errors.usageContext ? true : undefined}
              aria-describedby={errors.usageContext ? ids.usageError : undefined}
            />
            {errors.usageContext && (
              <FieldError id={ids.usageError}>{errors.usageContext}</FieldError>
            )}
          </div>

          <fieldset
            className="space-y-3"
            aria-describedby={errors.usageConditions ? ids.conditionsError : undefined}
          >
            <legend className="text-lg font-bold">{COPY.conditionsLabel}</legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {USAGE_CONDITION_OPTIONS.map(({ value, label }) => (
                <label
                  key={value}
                  className={cn(
                    'flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-transparent bg-muted/60 px-4 text-sm font-semibold transition-colors',
                    'hover:bg-muted has-checked:border-primary has-checked:bg-primary/15',
                    'has-focus-visible:ring-2 has-focus-visible:ring-ring',
                  )}
                >
                  <input
                    type="checkbox"
                    className="size-4 shrink-0 cursor-pointer accent-brand"
                    checked={values.usageConditions.includes(value)}
                    onChange={(event) => toggleCondition(value, event.target.checked)}
                  />
                  {label}
                </label>
              ))}
            </div>
            {errors.usageConditions && (
              <FieldError id={ids.conditionsError}>{errors.usageConditions}</FieldError>
            )}
          </fieldset>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={ids.quantity} className="text-sm">
                {COPY.quantityLabel}
              </Label>
              <div className="relative">
                <Input
                  ref={quantityRef}
                  id={ids.quantity}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={100}
                  step={1}
                  className="pe-16"
                  value={Number.isNaN(values.quantity) ? '' : values.quantity}
                  onChange={(event) =>
                    onChange({
                      quantity:
                        event.target.value === '' ? Number.NaN : Number(event.target.value),
                    })
                  }
                  aria-invalid={errors.quantity ? true : undefined}
                  aria-describedby={errors.quantity ? ids.quantityError : undefined}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 end-3.5 flex items-center text-sm text-muted-foreground"
                >
                  {COPY.quantityUnit}
                </span>
              </div>
              {errors.quantity && (
                <FieldError id={ids.quantityError}>{errors.quantity}</FieldError>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor={ids.color} className="text-sm">
                {COPY.colorLabel}
              </Label>
              <Select
                id={ids.color}
                value={values.colorPreference ?? ''}
                onChange={(event) =>
                  onChange({ colorPreference: event.target.value || undefined })
                }
                aria-invalid={errors.colorPreference ? true : undefined}
                aria-describedby={errors.colorPreference ? ids.colorError : undefined}
              >
                <option value="">{COPY.colorPlaceholder}</option>
                {selectableColors.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </Select>
              {errors.colorPreference && (
                <FieldError id={ids.colorError}>{errors.colorPreference}</FieldError>
              )}
            </div>
          </div>

          <aside
            aria-labelledby={ids.material}
            className="space-y-2 rounded-2xl bg-muted/60 p-5 sm:p-6"
          >
            <h2 id={ids.material} className="sr-only">
              {COPY.materialTitle}
            </h2>
            {recommendedMaterial ? (
              <>
                <p className="text-xl font-bold">
                  {recommendedMaterial.statusLabel ?? COPY.materialStatus}
                  {' · '}
                  <span dir="ltr">{recommendedMaterial.name}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  {recommendedMaterial.description ?? COPY.materialDescription}
                </p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{COPY.materialPending}</p>
            )}
          </aside>

          <aside
            role="note"
            aria-labelledby={ids.safety}
            className="space-y-2 rounded-2xl bg-primary/15 p-5 sm:p-6"
          >
            <h2 id={ids.safety} className="text-base font-bold">
              {COPY.safetyTitle}
            </h2>
            <p className="text-sm text-muted-foreground">{COPY.safetyMessage}</p>
          </aside>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onBack}
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
            >
              {COPY.previous}
            </button>
            <button
              type="button"
              onClick={handleNext}
              className={cn(buttonVariants({ size: 'lg' }))}
            >
              {COPY.next}
              <ArrowLeft className="ltr:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </Card>
      </div>
    </section>
  )
}

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} role="alert" className="text-xs font-medium text-destructive">
      {children}
    </p>
  )
}
