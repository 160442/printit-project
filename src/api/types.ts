/** Wire types of the backend (see swagger.yaml). Money values are decimal strings in SYP. */
export type Money = string

export type UserRole = 'CUSTOMER' | 'ADMIN' | (string & {})

export interface SessionUser {
  id: string
  fullName: string
  email: string
  phone: string
  role: UserRole
  isVerified: boolean
}

export type OrderStatus =
  | 'PENDING_PAYMENT'
  | 'CONFIRMED'
  | 'IN_PROGRESS'
  | 'READY_FOR_DELIVERY'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'

export interface Address {
  recipientName: string
  phone: string
  city: string
  details: string
  latitude?: number
  longitude?: number
}

export interface OrderItemDto {
  id: string
  orderId: string
  sourceType: 'CATALOG' | 'CUSTOM'
  productVariantId?: string | null
  quoteId?: string | null
  title: string
  material?: string | null
  color?: string | null
  quantity: number
  unitPrice: Money
  lineTotal: Money
  reviewed: boolean
  fulfillmentMode: 'IN_STOCK' | 'MADE_TO_ORDER'
  estimatedProductionDays?: number | null
}

export interface OrderDto {
  id: string
  customerId: string
  source: 'CATALOG' | 'CUSTOM'
  status: OrderStatus
  items: OrderItemDto[]
  shippingAddress: Address
  subtotal: Money
  shippingFee: Money
  total: Money
  currency: 'SYP'
  createdAt: string
  updatedAt: string
}

export interface Pagination {
  page: number
  limit: number
  total: number
}

export interface OrderListDto {
  data: OrderDto[]
  pagination: Pagination
}

export interface QuoteDto {
  id: string
  customRequestId: string
  quantity: number
  material: string
  unitPrice: Money
  total: Money
  currency: 'SYP'
  estimatedProductionDays: number
  notes?: string | null
  status: 'SENT' | 'ACCEPTED' | 'DECLINED' | 'EXPIRED'
  expiresAt: string
  createdAt: string
}

export interface QuoteShippingPreviewDto {
  subtotal: Money
  shippingFee: Money
  total: Money
  currency: 'SYP'
}

export interface AcceptQuoteInput {
  status: 'ACCEPTED'
  shippingAddress: Address
  /** The `shippingFee` the customer saw in the preview. */
  expectedShippingFee: Money
}

export interface DeclineQuoteInput {
  status: 'DECLINED'
}

export interface QuoteDecisionDto {
  quote: QuoteDto
  order: OrderDto | null
}

export interface PaymentAttemptDto {
  id: string
  orderId: string
  status: 'SUCCEEDED' | 'FAILED'
  amount: Money
  currency: 'SYP'
  failureReason?: string | null
  createdAt: string
}

export interface PaymentAttemptResultDto {
  attempt: PaymentAttemptDto
  order: OrderDto
}

export type MockPaymentScenario = 'SUCCESS' | 'FAILURE'

export interface LoginInput {
  email: string
  password: string
}

export interface RegisterInput {
  fullName: string
  email: string
  phone: string
  password: string
}

export interface RequestAttachmentDto {
  id: string
  fileName: string
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp'
  sizeBytes: number
  /** Session-protected API path (e.g. `/api/v1/custom-requests/:id/attachments/:id/content`). */
  contentUrl: string
}

export interface CustomRequestDto {
  id: string
  attachments: RequestAttachmentDto[]
}
