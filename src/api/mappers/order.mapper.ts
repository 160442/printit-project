import type { Address, OrderDto, OrderStatus } from '../types'
import { formatSyp } from './format'

/** Timeline stages shown on the tracking page, in order. */
export const TRACKING_STAGES = ['design', 'printing', 'packing', 'shipping', 'delivered'] as const
export type TrackingStage = (typeof TRACKING_STAGES)[number]

/**
 * Backend status → timeline stage index (-1 = not started / cancelled).
 * ASSUMPTION: CONFIRMED means the order is in the design stage, and
 * IN_PROGRESS is printing. Confirm with the backend team.
 */
const STAGE_INDEX: Record<OrderStatus, number> = {
  PENDING_PAYMENT: -1,
  CONFIRMED: 0,
  IN_PROGRESS: 1,
  READY_FOR_DELIVERY: 2,
  SHIPPED: 3,
  DELIVERED: 4,
  CANCELLED: -1,
}

const STATUS_LABEL: Record<OrderStatus, string> = {
  PENDING_PAYMENT: 'بانتظار الدفع',
  CONFIRMED: 'مرحلة التصميم',
  IN_PROGRESS: 'قيد الطباعة',
  READY_FOR_DELIVERY: 'قيد التجهيز',
  SHIPPED: 'قيد الشحن',
  DELIVERED: 'تم التسليم',
  CANCELLED: 'ملغي',
}

const FINISHED: ReadonlySet<OrderStatus> = new Set(['DELIVERED', 'CANCELLED'])

/** UI-ready order. Components never see the raw DTO. */
export interface OrderView {
  id: string
  /** Display code. The backend has no human order number, so it is derived from the id. */
  number: string
  status: OrderStatus
  statusLabel: string
  isCurrent: boolean
  isPaid: boolean
  /** -1 when the order has not reached the first stage. */
  stageIndex: number
  /** Quote of the first item (custom orders) — used to find the request photo. */
  quoteId: string | null
  title: string
  itemCount: number
  /** e.g. "كحلي · 2 قطعة · PETG" */
  specs: string
  subtotal: string
  shippingFee: string
  total: string
  recipient: string
  /** Address as separate lines: recipient, city, details. */
  addressLines: string[]
  city: string
  createdAt: string
}

function addressLines(address: Address): string[] {
  return [address.recipientName, address.city, address.details]
}

export function mapOrder(dto: OrderDto): OrderView {
  const [first] = dto.items
  const extra = dto.items.length - 1
  const specs = first
    ? [first.color, `${first.quantity} ${first.quantity === 1 ? 'قطعة' : 'قطع'}`, first.material]
        .filter(Boolean)
        .join(' · ')
    : ''

  return {
    id: dto.id,
    number: `PN-${dto.id.slice(0, 8).toUpperCase()}`,
    status: dto.status,
    statusLabel: STATUS_LABEL[dto.status],
    isCurrent: !FINISHED.has(dto.status),
    isPaid: dto.status !== 'PENDING_PAYMENT' && dto.status !== 'CANCELLED',
    stageIndex: STAGE_INDEX[dto.status],
    quoteId: first?.quoteId ?? null,
    title: first ? (extra > 0 ? `${first.title} +${extra}` : first.title) : '—',
    itemCount: dto.items.length,
    specs,
    subtotal: formatSyp(dto.subtotal),
    shippingFee: formatSyp(dto.shippingFee),
    total: formatSyp(dto.total),
    recipient: dto.shippingAddress.recipientName,
    addressLines: addressLines(dto.shippingAddress),
    city: dto.shippingAddress.city,
    createdAt: dto.createdAt,
  }
}
