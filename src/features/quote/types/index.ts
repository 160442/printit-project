import type { Quote, QuoteRequest } from '@/shop/shared/types'

export type { Quote, QuoteRequest }

export interface QuoteDraft {
  photos: string[]
  measurements: {
    width: string
    height: string
    depth: string
    unit: string
  }
  usage: string
  notes: string
  name: string
  phone: string
  brand: string
  model: string
}

export type SubmitQuoteResponse = QuoteRequest
