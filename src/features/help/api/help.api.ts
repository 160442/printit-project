import { apiClient } from '@/shared/lib/axios'
import { delay } from '@/shared/lib/delay'
import { env } from '@/shared/lib/env'
import type { HelpRequestPayload, HelpRequestReceipt } from '../types/help.types'

export async function submitHelpRequest(
  payload: HelpRequestPayload,
): Promise<HelpRequestReceipt> {
  if (env.useMockApi) {
    await delay()
    return { reference: `HR-${crypto.randomUUID().slice(0, 6).toUpperCase()}` }
  }

  // NOTE: this endpoint is not in the current OpenAPI contract (v1.4) yet.
  const { data } = await apiClient.post<HelpRequestReceipt>('/help/requests', payload)
  return data
}
