import { env } from '@/shared/lib/env'

/**
 * The shipping fee belongs to the server (SHIPPING_FEE_SYP) and no endpoint exposes it before
 * a catalog order is created. Only the mock mode shows a demo number.
 */
export const CATALOG_SHIPPING_FEE = env.useMockApi ? 15 : 0
export const SHIPPING_PENDING_LABEL = env.useMockApi ? null : 'يُحتسب عند تأكيد الطلب'

export function formatLs(value: number): string {
  return `${new Intl.NumberFormat('en-US').format(value)} ل.س`
}
