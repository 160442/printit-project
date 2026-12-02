import { useState } from 'react'
import { ArrowLeftIcon } from '@/shared/components/icons/ArrowLeftIcon'
import { useNavigate } from 'react-router'
import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import {
  REQUEST_TYPE_SELECTION_COPY as COPY,
  SERVICE_OPTIONS,
} from '../constants/service-options'
import type { CustomRequestType } from '../types/custom-request.types'
import { RequestFlowHeader } from './custom-request/RequestFlowHeader'
import { RequestReviewProgress } from './custom-request/RequestReviewProgress'
import { ServiceOptionCard } from './ServiceOptionCard'

/**
 * Stage 1 of the request flow — Request Type Selection (Figma screen 01).
 * "Default" and "Selected" are two states of this one screen: nothing is
 * selected at first, exactly one option can be selected, and the selected
 * option decides which request flow "Next" opens.
 */
export function RequestTypeSelection() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<CustomRequestType | null>(null)

  const selectedOption = SERVICE_OPTIONS.find((option) => option.type === selected)

  function handleNext() {
    if (selectedOption) navigate(selectedOption.path)
  }

  return (
    <section dir="rtl" className="mx-auto w-full max-w-[1024px] space-y-8">
      <RequestFlowHeader />

      <RequestReviewProgress currentStep={1} />

      <Card className="max-w-[984px] space-y-6 rounded-none border-brand/15 p-5 shadow-none sm:p-10">
        <h2 id="request-type-heading" className="text-2xl/8 font-bold">
          {COPY.cardTitle}
        </h2>

        <div
          role="radiogroup"
          aria-labelledby="request-type-heading"
          className="grid gap-5 md:grid-cols-2"
        >
          {SERVICE_OPTIONS.map((option) => (
            <ServiceOptionCard
              key={option.type}
              option={option}
              name="request-type"
              selected={selected === option.type}
              onSelect={setSelected}
            />
          ))}
        </div>

        <div className="border-t border-border pt-6">
          <Button
            type="button"
            size="lg"
            disabled={!selectedOption}
            onClick={handleNext}
            className="rounded-none bg-brand text-brand-foreground hover:bg-brand/90"
          >
            {COPY.next}
            <ArrowLeftIcon className="size-5 rtl:rotate-0 ltr:rotate-180" />
          </Button>
        </div>
      </Card>
    </section>
  )
}
