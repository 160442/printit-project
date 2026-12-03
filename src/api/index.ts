/**
 * Public surface of the API layer. Components and features import ONLY from
 * here (hooks, view models, errors) — never axios, `client` or `endpoints`.
 */
export { ApiError, getErrorMessage, isApiError } from './errors'
export { queryKeys } from './hooks/keys'
export { useCheckoutSummary, usePlaceOrder } from './hooks/use-checkout'
export type { PlaceOrderInput } from './hooks/use-checkout'
export { useOrderPhoto } from './hooks/use-order-photo'
export { useOrder, useOrders } from './hooks/use-orders'
export { useLogin, useLogout, useSession } from './hooks/use-session'
export type { CheckoutAddressForm, CheckoutSummaryView } from './mappers/checkout.mapper'
export { TRACKING_STAGES } from './mappers/order.mapper'
export type { OrderView } from './mappers/order.mapper'
export type { SessionUser } from './types'
