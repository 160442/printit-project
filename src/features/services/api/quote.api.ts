
import { apiClient } from "@/shared/lib/axios";
import type { Order } from "../types/order.types";
import type {
  Quote,
  QuoteDecisionInput,
} from "../types/quote.types";

const BASE_URL = "/quotes";

export interface QuoteDecisionResponse {
  quote: Quote;
order: Order | null;}

export async function getQuoteById(id: string): Promise<Quote> {
  const response = await apiClient.get<Quote>(
    `${BASE_URL}/${id}`,
  );

  return response.data;
}

export async function decideQuote(
  id: string,
  data: QuoteDecisionInput,
): Promise<QuoteDecisionResponse> {
  const response = await apiClient.patch<QuoteDecisionResponse>(
    `${BASE_URL}/${id}`,
    data,
  );

  return response.data;
}
