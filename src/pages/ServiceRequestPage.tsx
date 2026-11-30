import { Container } from '@/shared/components/layout/Container'
import { CustomRequestWizard } from '@/features/services/components/CustomRequestWizard'
import type { CustomRequestType } from '@/features/services/types/custom-request.types'

/** Target of a service card: opens the request wizard with the matching type. */
export function ServiceRequestPage({ type }: { type: CustomRequestType }) {
  return (
    <Container className="py-10 sm:py-14">
      <CustomRequestWizard type={type} />
    </Container>
  )
}
