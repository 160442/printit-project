import { ArrowLeftIcon } from '@/shared/components/icons/arrow-left-icon'
import { FlowButton } from '@/shared/components/ui/flowButton'
import { ORDER_FLOW_COPY as COPY } from '../constants/order-steps'

interface OrderStepNavigationProps {
  onBack?: () => void
  onNext: () => void
  /** Replaces "التالي ←" (e.g. the submit label, which has no arrow). */
  nextLabel?: string
  disabled?: boolean
}

const base = 'h-10 w-40 rounded-sm px-6 text-[13px] font-medium'

/** Previous (outlined, RTL start) and primary yellow button, as in Figma. */
export function OrderStepNavigation({ onBack, onNext, nextLabel, disabled }: OrderStepNavigationProps) {
  return (
    <div className="mt-10 flex items-center justify-between">
      {onBack ? (
        <FlowButton
          type="button"
          variant="outline"
          onClick={onBack}
          className={`${base} border-highlight bg-card text-foreground hover:bg-brand/5`}
        >
          {COPY.previous}
        </FlowButton>
      ) : (
        <span />
      )}
      <FlowButton
        type="button"
        disabled={disabled}
        onClick={onNext}
        className={`${base} bg-primary text-brand hover:bg-primary/90`}
      >
        {nextLabel ?? COPY.next}
        {!nextLabel && <ArrowLeftIcon className="size-4 rtl:rotate-0 ltr:rotate-180" />}
      </FlowButton>
    </div>
  )
}
