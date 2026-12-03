import { useQuery } from '@tanstack/react-query'
import { getCustomRequest } from '../endpoints/custom-requests.api'
import { getQuote } from '../endpoints/quotes.api'
import { queryKeys } from './keys'

/**
 * First photo of the custom request behind an order (order item → quote →
 * custom request → attachment). `data` is a session-protected image URL, or
 * null for catalog orders / requests without photos. Photo failures never
 * block the page: callers simply render without an image.
 */
export function useOrderPhoto(quoteId: string | null) {
  return useQuery({
    queryKey: queryKeys.orders.photo(quoteId ?? ''),
    enabled: Boolean(quoteId),
    retry: false,
    queryFn: async () => {
      const quote = await getQuote(quoteId as string)
      const request = await getCustomRequest(quote.customRequestId)
      return request.attachments[0]?.contentUrl ?? null
    },
  })
}
