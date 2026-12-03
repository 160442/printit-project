import { delay } from '@/shared/lib/delay'
import type { HelpRequestPayload, HelpRequestReceipt } from '../types/help.types'

/** Demo only: the backend has no help-requests endpoint yet, so nothing is sent. */
export async function submitHelpRequest(
  _payload: HelpRequestPayload,
): Promise<HelpRequestReceipt> {
  await delay()
  return { reference: `HR-${crypto.randomUUID().slice(0, 6).toUpperCase()}` }
}
