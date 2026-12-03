import type { Address, QuoteDto, QuoteShippingPreviewDto } from '../types'
import { formatSyp } from './format'

/** Delivery form of the checkout page. */
export interface CheckoutAddressForm {
  fullName: string
  phone: string
  city: string
  district: string
  street: string
  notes: string
}

export function toShippingAddress(form: CheckoutAddressForm): Address {
  const details = [form.district, form.street, form.notes].map((part) => part.trim()).filter(Boolean)
  return {
    recipientName: form.fullName.trim(),
    phone: form.phone.trim(),
    city: form.city.trim(),
    details: details.join('، '),
  }
}

export interface CheckoutSummaryView {
  material: string
  quantity: number
  productionDays: number
  lines: { label: string; amount: string }[]
  total: string
  /** Raw fee the customer saw; sent back as `expectedShippingFee`. */
  shippingFeeRaw: string
}

export function mapCheckoutSummary(quote: QuoteDto, preview: QuoteShippingPreviewDto): CheckoutSummaryView {
  return {
    material: quote.material,
    quantity: quote.quantity,
    productionDays: quote.estimatedProductionDays,
    lines: [
      { label: 'تصنيع القطعة', amount: formatSyp(preview.subtotal) },
      { label: 'التوصيل', amount: formatSyp(preview.shippingFee) },
    ],
    total: formatSyp(preview.total),
    shippingFeeRaw: preview.shippingFee,
  }
}
