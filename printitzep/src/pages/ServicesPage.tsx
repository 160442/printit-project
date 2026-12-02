import { Container } from '@/shared/components/layout/Container'
import { RequestTypeSelection } from '@/features/services/components/RequestTypeSelection'

/** Entry point of the Services feature: pick a request type. */
export function ServicesPage() {
  return (
    <Container className="py-10 sm:py-16">
      <RequestTypeSelection />
    </Container>
  )
}