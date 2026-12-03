import { ORDER_FLOW_COPY as COPY } from '../constants/order-steps'
import { OrderProgressStepper } from './order-progress-stepper'

/** Heading, subtitle and progress stepper shared by every order step. */
export function OrderFlowHeader({ currentStep }: { currentStep: number }) {
  return (
    <>
      <header>
        <h1 className="text-balance text-4xl leading-[1.45] font-bold text-foreground sm:text-[47px]">
          {COPY.heading}
        </h1>
        <p className="mt-6 text-base leading-[1.45] font-medium text-[#6f5d7f] dark:text-muted-foreground">{COPY.intro}</p>
      </header>
      <div className="mt-5">
        <OrderProgressStepper currentStep={currentStep} />
      </div>
    </>
  )
}
