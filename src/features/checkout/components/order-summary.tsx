import type { CheckoutSummaryView } from '@/api'
import { FlowButton } from '@/shared/components/ui/flowButton'
import { CHECKOUT_COPY as COPY } from '../constants/checkout'

interface OrderSummaryProps {
  formId: string
  summary: CheckoutSummaryView
  canConfirm: boolean
  pending: boolean
}

/** Sticky quote summary; the confirm button submits the checkout form. */
export function OrderSummary({ formId, summary, canConfirm, pending }: OrderSummaryProps) {
  return (
    <aside
      aria-labelledby="order-summary-title"
      className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-6"
    >
      <h2 id="order-summary-title" className="text-2xl leading-[1.45] font-bold">
        {COPY.summary.title}
      </h2>
      <p className="mt-3 text-sm text-muted-foreground">
        {COPY.summary.subtitle} · {summary.material}
      </p>

      <dl className="mt-4 space-y-3 text-sm">
        {summary.lines.map((line) => (
          <div key={line.label} className="flex items-center justify-between gap-4">
            <dt>{line.label}</dt>
            <dd className="font-bold">{line.amount}</dd>
          </div>
        ))}
        <div className="flex items-center justify-between gap-4 border-t border-border pt-3">
          <dt>الإجمالي</dt>
          <dd className="font-bold">{summary.total}</dd>
        </div>
      </dl>

      <p className="mt-4 text-xs leading-5">التصنيع: {summary.productionDays} أيام عمل.</p>

      <FlowButton
        type="submit"
        form={formId}
        disabled={!canConfirm || pending}
        className="mt-5 h-10 w-full rounded-sm bg-primary text-[13px] font-medium text-brand hover:bg-primary/90"
      >
        {COPY.summary.confirm}
      </FlowButton>
    </aside>
  )
}
