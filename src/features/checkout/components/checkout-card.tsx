import type { ReactNode } from 'react'

interface CheckoutCardProps {
  step: number
  title: string
  children: ReactNode
}

/** White bordered section card with a numbered title ("1 · عنوان التوصيل"). */
export function CheckoutCard({ step, title, children }: CheckoutCardProps) {
  return (
    <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
      <h2 className="mb-5 text-2xl leading-[1.45] font-bold">
        {step} · {title}
      </h2>
      <div className="space-y-5">{children}</div>
    </section>
  )
}
