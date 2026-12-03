import { apiClient } from '../client'
import type { MockPaymentScenario, PaymentAttemptResultDto } from '../types'

/** ASSUMPTION: path and body — confirm against swagger.yaml. Idempotent through the key. */
export async function createPaymentAttempt(
  orderId: string,
  idempotencyKey: string,
  scenario: MockPaymentScenario = 'SUCCESS',
): Promise<PaymentAttemptResultDto> {
  const { data } = await apiClient.post<PaymentAttemptResultDto>(
    `/orders/${orderId}/payment-attempts`,
    { scenario },
    { headers: { 'Idempotency-Key': idempotencyKey } },
  )
  return data
}
