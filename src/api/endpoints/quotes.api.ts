import { apiClient } from '../client'
import type {
  AcceptQuoteInput,
  DeclineQuoteInput,
  QuoteDecisionDto,
  QuoteDto,
  QuoteShippingPreviewDto,
} from '../types'

export async function getQuote(id: string): Promise<QuoteDto> {
  const { data } = await apiClient.get<QuoteDto>(`/quotes/${id}`)
  return data
}

/** GET /quotes/{id}/shipping-preview (confirmed in swagger.yaml). */
export async function previewQuoteShipping(id: string): Promise<QuoteShippingPreviewDto> {
  const { data } = await apiClient.get<QuoteShippingPreviewDto>(`/quotes/${id}/shipping-preview`)
  return data
}

export async function decideQuote(
  id: string,
  input: AcceptQuoteInput | DeclineQuoteInput,
): Promise<QuoteDecisionDto> {
  const { data } = await apiClient.patch<QuoteDecisionDto>(`/quotes/${id}`, input)
  return data
}
