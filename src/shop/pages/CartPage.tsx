import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, SearchX } from 'lucide-react'
import { Container } from '@/shop/shared/components/layout'
import {
  CartLineItem,
  CartMobileBar,
  CartSearch,
  CartSummary,
  CartTip,
  lineKey,
  useCart,
} from '@/shop/features/cart'

const number = new Intl.NumberFormat('en-US')

export function CartPage() {
  const { items, count, clear } = useCart()
  const isEmpty = items.length === 0
  const [query, setQuery] = useState('')
  const [confirmClear, setConfirmClear] = useState(false)

  const needle = query.trim().toLowerCase()
  const visible = useMemo(
    () =>
      needle ? items.filter((line) => `${line.name} ${line.subtitle ?? ''}`.toLowerCase().includes(needle)) : items,
    [items, needle],
  )

  const handleClear = () => {
    clear()
    setQuery('')
    setConfirmClear(false)
  }

  return (
    <div>
      <Container className={isEmpty ? 'pt-10 pb-16 sm:pt-14 sm:pb-20' : 'pt-10 pb-28 sm:pt-14 lg:pb-24'}>
        <h1 className="text-3xl leading-tight font-extrabold text-foreground sm:text-4xl">سلّتك.</h1>
        <p className="mt-3 text-xs text-foreground">
          {isEmpty ? 'تفاصيلك الحلوة هون' : `${number.format(count)} ${count === 1 ? 'قطعة' : 'قطع'} بانتظارك`}
        </p>

        {isEmpty ? (
          <div className="flex flex-col items-center px-4 pt-24 pb-16 text-center sm:pt-32 sm:pb-28">
            <p className="text-sm text-foreground">لسّا ما في قطع بالسلة. شو رأيك نلاقي شي إلك؟</p>
            <Link
              to="/products"
              className="btn-effect--stingray mt-5 inline-flex h-9 items-center justify-center gap-3 rounded-[4px] bg-[#ffcc09] px-6 text-xs font-bold text-[#3b1d55] transition hover:bg-[#3b1d55] hover:text-[#ffcc09] focus-visible:ring-3 focus-visible:ring-[#ffcc09]/60 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              اكتشف المنتجات
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CartSearch value={query} onChange={setQuery} />

              {confirmClear ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleClear}
                    className="bp-btn !h-11 btn-effect--inverse"
                  >
                    تأكيد التفريغ
                  </button>
                  <button type="button" onClick={() => setConfirmClear(false)} className="bp-btn bp-btn-outline btn-effect--sweep !h-11">
                    إلغاء
                  </button>
                </div>
              ) : (
                <button type="button" onClick={() => setConfirmClear(true)} className="bp-btn bp-btn-outline btn-effect--sweep !h-11">
                  تفريغ السلة
                </button>
              )}
            </div>

            {needle && (
              <p className="mt-5 text-xs font-medium text-foreground" aria-live="polite">
                {`${number.format(visible.length)} من ${number.format(items.length)} · الملخص يشمل كل قطع السلة`}
              </p>
            )}

            <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_21rem]">
              <div className="space-y-4">
                {visible.length === 0 ? (
                  <div className="bp-card flex flex-col items-center px-6 py-14 text-center">
                    <div className="flex size-12 items-center justify-center bg-[#ffcc09] text-[#3b1d55]">
                      <SearchX className="size-6" />
                    </div>
                    <p className="mt-4 text-[15px] font-extrabold text-foreground">ما لقينا هالقطعة بسلتك</p>
                    <p className="mt-1.5 text-sm text-foreground">جرّب كلمة ثانية، أو امسح البحث لتشوف كل القطع.</p>
                    <button type="button" onClick={() => setQuery('')} className="bp-btn bp-btn-outline btn-effect--sweep mt-5">
                      مسح البحث
                    </button>
                  </div>
                ) : (
                  visible.map((line, index) => (
                    <CartLineItem key={lineKey(line)} line={line} index={index} query={query} />
                  ))
                )}

                <CartTip />
                <Link to="/products" className="bp-btn bp-btn-outline btn-effect--sweep !h-10 !px-6 !text-sm">
                  متابعة التسوق
                </Link>
              </div>
              <CartSummary />
            </div>

            <CartMobileBar />
          </>
        )}
      </Container>
    </div>
  )
}
