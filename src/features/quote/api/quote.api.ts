import { apiClient } from '@/shop/shared/lib/axios'
import { env } from '@/shared/lib/env'
import { createCustomRequest } from '@/features/quote/api/quote.live'
import type { Quote, QuoteRequest } from '@/shop/shared/types'
import type { QuoteDraft, SubmitQuoteResponse } from '@/features/quote/types'

export const quoteApi = {
  submit: async (draft: QuoteDraft): Promise<SubmitQuoteResponse> =>
    env.useMockApi
      ? ((await apiClient.post<QuoteRequest>('/quote', draft)).data as SubmitQuoteResponse)
      : createCustomRequest(draft),

  getById: async (id: string): Promise<Quote> =>
    (await apiClient.get<Quote>(`/quote/${id}`)).data,
}
