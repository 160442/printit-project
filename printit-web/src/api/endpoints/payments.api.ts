import { apiClient } from '../client'
import { ApiError, toApiError } from '../errors'
import type { MockPaymentScenario, PaymentAttemptResultDto } from '../types'

/**
 * POST /orders/{id}/payment-attempts — mock payment (needs MOCK_PAYMENTS_ENABLED on the server).
 * Body field is `testScenario`; `Idempotency-Key` (8–128 chars) is required and must differ
 * from the key used to create the order.
 */
export async function createPaymentAttempt(
  orderId: string,
  idempotencyKey: string,
  scenario: MockPaymentScenario = 'SUCCESS',
): Promise<PaymentAttemptResultDto> {
  try {
    const { data } = await apiClient.post<PaymentAttemptResultDto>(
      `/orders/${orderId}/payment-attempts`,
      { testScenario: scenario },
      { headers: { 'Idempotency-Key': idempotencyKey } },
    )
    return data
  } catch (error) {
    const failure = toApiError(error)
    // swagger: 404 also means mock payments are disabled on this server.
    if (failure.status === 404) {
      throw new ApiError({ status: 404, code: 'MOCK_PAYMENTS_DISABLED', message: failure.message })
    }
    throw error
  }
}
