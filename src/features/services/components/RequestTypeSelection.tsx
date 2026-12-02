import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ArrowLeftIcon } from '@/shared/components/icons/ArrowLeftIcon'
import { Button } from '@/shared/components/ui/button'
import {
  REQUEST_TYPE_SELECTION_COPY as COPY,
  SERVICE_OPTIONS,
} from '../constants/service-options'
import type { CustomRequestType } from '../types/custom-request.types'
import { RequestTypeStepper } from './RequestTypeStepper'
import { ServiceOptionCard } from './ServiceOptionCard'

/**
 * Phase 1 — Request Type Selection (Figma "Order" 451:4028).
 * Nothing is selected at first, exactly one option can be selected, and the
 * selected option decides which request flow "Next" opens.
 */
export function RequestTypeSelection() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<CustomRequestType | null>(null)

  const selectedOption = SERVICE_OPTIONS.find((option) => option.type === selected)

  function handleNext() {
    if (selectedOption) navigate(selectedOption.path)
  }

  return (
    <section dir="rtl" className="mx-auto w-full max-w-[1240px]">
      <header>
        <h1 className="text-balance text-4xl leading-[1.45] font-bold sm:text-[47px]">
          {COPY.heading}
        </h1>
        <p className="mt-6 text-base leading-[1.45] font-medium text-[#6f5d7f]">
          {COPY.intro}
        </p>
      </header>

      <div className="mt-5">
        <RequestTypeStepper currentStep={1} />
      </div>

      <h2
        id="request-type-heading"
        className="mt-6 text-3xl leading-[1.45] font-bold sm:text-[33px]"
      >
        {COPY.cardTitle}
      </h2>

      <div
        role="radiogroup"
        aria-labelledby="request-type-heading"
        className="mt-6 grid gap-6 md:grid-cols-2 md:gap-10"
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

      <Button
        type="button"
        disabled={!selectedOption}
        onClick={handleNext}
        className="mt-6 h-10 w-40 rounded-sm bg-primary px-6 text-[13px] font-medium text-brand hover:bg-primary/90"
      >
        {COPY.next}
        <ArrowLeftIcon className="size-4 rtl:rotate-0 ltr:rotate-180" />
      </Button>
    </section>
  )
}
