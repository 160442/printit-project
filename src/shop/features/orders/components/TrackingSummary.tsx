import { Package } from 'lucide-react'
import { formatLs } from '@/shop/features/products'
import type { Order } from '@/shop/shared/types'

export function TrackingSummary({ order }: { order: Order }) {
  const addressLines = order.address.split('،').map((line) => line.trim()).filter(Boolean)

  return (
    <aside className="pi-card self-start p-5">
      <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[6px] bg-muted">
        {order.image ? (
          <img src={order.image} alt={order.partName} className="size-full object-cover" />
        ) : (
          <Package className="size-14 text-[#c5cce0]" strokeWidth={1} />
        )}
      </div>

      <h2 className="mt-5 text-lg font-bold text-foreground">{order.partName}</h2>
      <div className="mt-2 space-y-1">
        {order.specLines.map((line) => (
          <p key={line} className="text-xs text-muted-foreground">
            {line}
          </p>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-xs text-muted-foreground">المبلغ المدفوع</span>
        <span className="text-sm font-bold text-foreground">{formatLs(order.total)}</span>
      </div>

      <div className="mt-4 space-y-1 text-xs text-muted-foreground">
        <p>{order.customerName}</p>
        {addressLines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <div className="mt-5 flex justify-end">
        <button type="button" className="pi-btn pi-btn-outline btn-effect--sweep">
          مساعدة بالطلب
        </button>
      </div>
    </aside>
  )
}
