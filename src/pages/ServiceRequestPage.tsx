import { Container } from '@/shared/components/layout/Container'
import { CustomRequestFlow } from '@/features/services/components/custom-request-flow'
import type { CustomRequestType } from '@/features/services/types/custom-request.types'

/** Target of a service card: opens the request flow with the matching type. */
export function ServiceRequestPage({ type }: { type: CustomRequestType }) {
  return (
    <Container className="py-10 sm:py-14">
      <CustomRequestFlow type={type} />
    </Container>
  )
}
