import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
  ORDER_TYPE_COPY as COPY,
  ORDER_TYPE_OPTIONS,
} from '../constants/order-type-options'
import { useOrderDraftStore } from '../store/order-draft.store'
import type { CustomRequestType } from '../types/custom-request.types'
import { OrderFlowHeader } from './order-flow-header'
import { OrderStepNavigation } from './order-step-navigation'
import { OrderTypeCard } from './order-type-card'

/** Step 1 — order type (Figma 451:4028). One option must be chosen to continue. */
export function OrderTypeSelection() {
  const navigate = useNavigate()
  const startOrder = useOrderDraftStore((state) => state.startOrder)
  const [selected, setSelected] = useState<CustomRequestType | null>(
    () => useOrderDraftStore.getState().type,
  )
  const option = ORDER_TYPE_OPTIONS.find((item) => item.type === selected)

  function handleNext() {
    if (!option) return
    startOrder(option.type)
    navigate(option.path)
  }

  return (
    <section>
      <OrderFlowHeader currentStep={1} />

      <h2 id="order-type-heading" className="mt-6 text-3xl leading-[1.45] font-bold text-foreground sm:text-[33px]">
        {COPY.cardTitle}
      </h2>

      <div
        role="radiogroup"
        aria-labelledby="order-type-heading"
        className="mt-6 grid gap-6 md:grid-cols-2 md:gap-10"
      >
        {ORDER_TYPE_OPTIONS.map((item) => (
          <OrderTypeCard
            key={item.type}
            option={item}
            name="order-type"
            selected={selected === item.type}
            onSelect={setSelected}
          />
        ))}
      </div>

      <OrderStepNavigation onNext={handleNext} disabled={!option} />
    </section>
  )
}
