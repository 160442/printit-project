import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { ImageWithFallback } from '@/shop/shared/components/ui/image-with-fallback'
import { Package, Trash2 } from 'lucide-react'
import type { CartLine } from '@/shop/shared/types'
import { formatLs } from '@/features/cart/config'
import { lineKey, useCartStore } from '@/features/cart/store/cart.store'
import { Highlight } from '@/features/cart/components/Highlight'
import { QuantityStepper } from '@/features/cart/components/QuantityStepper'

/**
 * One product in the cart. The photo is on the start side; the name and the variant line sit beside it.
 * Bottom row: quantity + remove on the start side, the line total (with the unit price under it) on the end side.
 */
export function CartLineItem({ line, index = 0, query = '' }: { line: CartLine; index?: number; query?: string }) {
  const setQuantity = useCartStore((state) => state.setQuantity)
  const remove = useCartStore((state) => state.remove)
  const [leaving, setLeaving] = useState(false)
  const timer = useRef<number>(0)
  const key = lineKey(line)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const handleRemove = () => {
    setLeaving(true)
    timer.current = window.setTimeout(() => remove(key), 280)
  }

  return (
    <article
      style={{ '--i': index } as CSSProperties}
      className={`bp-card animate-line-in flex gap-4 p-4 sm:gap-5 sm:p-5 ${leaving ? 'animate-line-out' : ''}`}
    >
      <Link
        to={`/products/${line.productId}`}
        aria-label={line.name}
        className="group relative block size-24 shrink-0 self-start overflow-hidden rounded-[8px] bg-muted sm:size-32"
      >
        <ImageWithFallback
          src={line.image}
          alt=""
          width={128}
          height={128}
          className="size-full object-cover transition duration-500 group-hover:scale-105"
          fallback={<Package className="size-10 text-foreground" strokeWidth={1.2} aria-hidden />}
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/products/${line.productId}`}
              className="text-base leading-snug font-extrabold text-foreground hover:underline focus-visible:underline focus-visible:outline-none sm:text-lg"
            >
              <Highlight text={line.name} query={query} />
            </Link>
            {line.subtitle && (
              <p className="mt-1.5 text-xs leading-relaxed text-foreground">
                <Highlight text={line.subtitle} query={query} />
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleRemove}
            aria-label={`إزالة ${line.name} من السلة`}
            className="-m-1.5 flex shrink-0 items-center justify-center gap-1.5 p-1.5 text-xs text-foreground transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-primary/60 focus-visible:outline-none"
          >
            <Trash2 className="size-4" />
            <span className="hidden underline-offset-4 sm:inline">إزالة من السلة</span>
          </button>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pt-5">
          <QuantityStepper value={line.quantity} onChange={(value) => setQuantity(key, value)} />

          <div className="text-end" aria-live="polite">
            <p className="text-lg font-extrabold text-foreground sm:text-xl">{formatLs(line.price * line.quantity)}</p>
            <p className="mt-0.5 text-xs text-foreground">
              {line.quantity > 1 ? `${formatLs(line.price)} للقطعة` : 'سعر القطعة'}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}
