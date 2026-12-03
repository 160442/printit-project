export { cn } from 'cn'

export function formatPrice(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'SYP',
    maximumFractionDigits: 0,
  }).format(value)
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`
}
