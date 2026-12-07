import { useEffect, useRef } from 'react'
import { Check, Images, LoaderCircle, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { ROUTES } from '@/shared/lib/routes'
import { cn } from '@/shared/lib/utils'
import { useCartStore } from '@/features/cart/store/cart.store'
import { useAddToCart } from '../hooks/useHomeData'
import type { FeaturedPart } from '../types/home.types'



// On touch screens there is no hover, so the actions stay visible.
const TOUCH_VISIBLE = '[@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100'

// The library product behind each home picture (demo prices).
const LIBRARY: Record<string, { id: string; price: number }> = {
  handle: { id: 'PT-01', price: 45 },
  'pencil-cup': { id: 'PT-02', price: 35 },
  vase: { id: 'PT-03', price: 55 },
  gear: { id: 'PT-04', price: 40 },
  gift: { id: 'PT-05', price: 25 },
  bracket: { id: 'PT-06', price: 30 },
}

export function PartCard({ part }: { part: FeaturedPart; index: number }) {
  const { t } = useTranslation()
  const { parts } = t.home
  const { mutate, isPending, isSuccess, isError, reset } = useAddToCart()

  const addToCart = useCartStore((state) => state.add)
  const addInFlight = useRef(false)
  const lastAddAt = useRef(0)

  const handleAdd = () => {
    const now = Date.now()
    // Ignore the second click of a double-click, including when a fast mutation
    // settles between the two click events.
    if (addInFlight.current || isPending || now - lastAddAt.current < 800) return
    addInFlight.current = true
    lastAddAt.current = now
    mutate(part.id, {
      onSuccess: () => {
        if (part.variantId && part.price !== undefined) {
          addToCart({ id: part.id, variantId: part.variantId, price: part.price, name: part.title, image: part.image })
          return
        }
        const product = LIBRARY[part.id]
        if (!product) return
        addToCart({ ...product, variantId: `home-${part.id}`, name: part.title, image: part.image })
      },
      onError: () => {
        // The mutation status also drives the visible error state.
      },
      onSettled: () => {
        addInFlight.current = false
      },
    })
  }

  // Show the result for a moment, then go back to the normal button.
  useEffect(() => {
    if (!isSuccess && !isError) return
    const timer = window.setTimeout(reset, 2200)
    return () => window.clearTimeout(timer)
  }, [isSuccess, isError, reset])

  const cartLabel = isPending
    ? parts.adding
    : isSuccess
      ? parts.added
      : isError
        ? parts.addFailed
        : parts.addToCart
  const CartIcon = isPending ? LoaderCircle : isSuccess ? Check : ShoppingCart

  return (
    <article
      className={cn(
        'group relative overflow-hidden rounded-2xl bg-muted shadow-sm ring-1 ring-black/5 transition duration-500 ease-out',
        'hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/25',
        'focus-within:-translate-y-2 focus-within:shadow-2xl',
        'motion-reduce:transition-none',
      )}
    >
      <div style={{ aspectRatio: part.ratio }}>
        <img
          src={part.image}
          alt={part.title}
          width={400}
          height={Math.round(400 / part.ratio)}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition duration-700 ease-out group-hover:scale-105 group-focus-within:scale-105 motion-reduce:transition-none"
        />
      </div>

      {/* resting state: small glass pill, like a gallery tile */}
      <span
        className={cn(
          'pointer-events-none absolute bottom-3 start-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition duration-300',
          'group-hover:translate-y-2 group-hover:opacity-0 group-focus-within:opacity-0',
          '[@media(hover:none)]:hidden',
        )}
      >
        <Images className="size-4 shrink-0" aria-hidden="true" />
        <span className="truncate">{part.title}</span>
      </span>

      {/* hover state: soft shade + actions floating over the picture */}
      <div
        className={cn(
          'absolute inset-0 flex flex-col justify-end gap-3 bg-linear-to-t from-brand/85 via-brand/25 to-transparent p-4 opacity-0 transition duration-300',
          'group-hover:opacity-100 group-focus-within:opacity-100',
          '[@media(hover:none)]:opacity-100',
        )}
      >
        <div
          className={cn(
            'translate-y-3 text-white transition duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0',
            TOUCH_VISIBLE,
          )}
        >
          <p className="text-xs font-medium text-white/75">{part.category}</p>
          <h3 className="text-base font-extrabold leading-snug">{part.title}</h3>
        </div>

        <div
          className={cn(
            'flex translate-y-4 flex-wrap gap-2 transition delay-75 duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0',
            TOUCH_VISIBLE,
          )}
        >
          <Link
            to={ROUTES.library}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-transparent bg-primary px-3.5 text-xs font-bold text-primary-foreground outline-none transition-all duration-300 hover:border-white/80 hover:bg-primary/85 hover:shadow-md focus-visible:ring-2 focus-visible:ring-white"
          >
            {parts.details}
          </Link>
          {!part.isFallback && (
            <button
              type="button"
              disabled={isPending}
              onClick={handleAdd}
              aria-live="polite"
              className={cn(
                'inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-transparent bg-white/95 px-3.5 text-xs font-bold text-brand outline-none transition-all duration-300 hover:border-primary hover:bg-white hover:shadow-md focus-visible:ring-2 focus-visible:ring-white disabled:cursor-wait',
                isSuccess && 'bg-success text-white hover:bg-success',
                isError && 'bg-destructive text-white hover:bg-destructive',
              )}
            >
              <CartIcon className={cn('size-4', isPending && 'animate-spin')} aria-hidden="true" />
              {cartLabel}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}