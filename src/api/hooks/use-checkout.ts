import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createPaymentAttempt } from '../endpoints/payments.api'
import { decideQuote, getQuote, previewQuoteShipping } from '../endpoints/quotes.api'
import { mapCheckoutSummary, toShippingAddress, type CheckoutAddressForm } from '../mappers/checkout.mapper'
import { isApiError } from '../errors'
import { queryKeys } from './keys'

/** Quote + shipping preview shown in the checkout summary. */
export function useCheckoutSummary(quoteId: string | null) {
  return useQuery({
    queryKey: queryKeys.quotes.checkout(quoteId ?? ''),
    enabled: Boolean(quoteId),
    queryFn: async () => {
      const id = quoteId as string
      const [quote, preview] = await Promise.all([getQuote(id), previewQuoteShipping(id)])
      return mapCheckoutSummary(quote, preview)
    },
  })
}

export interface PlaceOrderInput {
  quoteId: string
  address: CheckoutAddressForm
  /** `shippingFeeRaw` from the checkout summary. */
  expectedShippingFee: string
}

/**
 * Places the order: accepts the quote (creates a PENDING_PAYMENT order), then
 * runs the demo payment. Both steps are idempotent, so retrying after a
 * failure is safe. Resolves with the order id.
 */
export function usePlaceOrder() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async ({ quoteId, address, expectedShippingFee }: PlaceOrderInput) => {
      const decision = await decideQuote(quoteId, {
        status: 'ACCEPTED',
        shippingAddress: toShippingAddress(address),
        expectedShippingFee,
      })
      if (!decision.order) throw new Error('Quote was accepted without an order')

      if (decision.order.status === 'PENDING_PAYMENT') {
        await createPaymentAttempt(decision.order.id, `pay-${decision.order.id}`)
      }
      return decision.order.id
    },
    onError: (error, { quoteId }) => {
      // Fee changed on the server: refresh the preview so the customer confirms the new total.
      if (isApiError(error) && error.code === 'SHIPPING_PRICE_CHANGED') {
        void client.invalidateQueries({ queryKey: queryKeys.quotes.checkout(quoteId) })
      }
    },
    onSettled: () => client.invalidateQueries({ queryKey: queryKeys.orders.all }),
  })
}
