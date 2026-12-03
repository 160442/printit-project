import { OrderPageShell } from '@/features/services/components/order-page-shell'
import { OrderTypeSelection } from '@/features/services/components/order-type-selection'

/** Step 1 of the order flow: pick an order type. */
export function ServicesPage() {
  return (
    <OrderPageShell>
      <OrderTypeSelection />
    </OrderPageShell>
  )
}
