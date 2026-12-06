import { OrderPageShell } from '@/features/services/components/order-page-shell'
import { OrderTypeSelection } from '@/features/services/components/order-type-selection'

/** Step 1 of the Figma custom-order flow: choose the kind of request. */
export function ServicesPage() {
  return (
    <OrderPageShell>
      <OrderTypeSelection />
    </OrderPageShell>
  )
}
