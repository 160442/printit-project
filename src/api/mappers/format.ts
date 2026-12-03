/** Formats a backend money string (decimal, SYP) for display, e.g. "45,000 ل.س". */
export function formatSyp(value: string): string {
  const amount = Number(value)
  if (Number.isNaN(amount)) return value
  return `${amount.toLocaleString('en-US', { maximumFractionDigits: 2 })} ل.س`
}
