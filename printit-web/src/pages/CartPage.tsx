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
} from '@/features/cart'

const number = new Intl.NumberFormat('en-US')

/** The purple basket with the yellow handle from the design, drawn as SVG so it follows the theme size. */
function EmptyCartIllustration() {
  return (
    <svg aria-hidden viewBox="150 60 520 490" width={130} height={122} className="h-28 w-auto sm:h-32">
      <ellipse cx="410" cy="520" rx="215" ry="24" fill="#c8c0ce" opacity="0.7" />
      {/* body */}
      <polygon points="176,274 410,350 410,500 240,425" fill="#6b4489" />
      <polygon points="410,350 644,270 595,415 410,500" fill="#583376" />
      {/* slits */}
      <g fill="#3b1d55">
        <rect x="236" y="345" width="16" height="62" rx="8" transform="rotate(-12 244 376)" />
        <rect x="282" y="358" width="16" height="62" rx="8" transform="rotate(-12 290 389)" />
        <rect x="328" y="372" width="16" height="62" rx="8" transform="rotate(-12 336 403)" />
        <rect x="372" y="386" width="16" height="62" rx="8" transform="rotate(-12 380 417)" />
        <rect x="436" y="386" width="16" height="62" rx="8" transform="rotate(12 444 417)" />
        <rect x="482" y="372" width="16" height="62" rx="8" transform="rotate(12 490 403)" />
        <rect x="528" y="358" width="16" height="62" rx="8" transform="rotate(12 536 389)" />
        <rect x="572" y="344" width="16" height="62" rx="8" transform="rotate(12 580 375)" />
      </g>
      {/* rim + opening */}
      <polygon points="172,272 420,178 645,268 410,358" fill="#8a62ab" />
      <polygon points="255,268 425,205 560,264 415,336" fill="#3b1d55" />
      {/* handle */}
      <path d="M262 270 C 235 150, 290 108, 372 105 C 452 105, 522 160, 535 285" fill="none" stroke="#e6b800" strokeWidth="46" strokeLinecap="round" />
      <path d="M262 270 C 235 150, 290 108, 372 105 C 452 105, 522 160, 535 285" fill="none" stroke="#ffcc05" strokeWidth="37" strokeLinecap="round" />
      <path d="M262 250 C 250 160, 300 124, 372 122" fill="none" stroke="#ffe27a" strokeWidth="9" strokeLinecap="round" opacity="0.8" />
      <circle cx="258" cy="268" r="10" fill="#3b1d55" />
      <circle cx="532" cy="288" r="10" fill="#3b1d55" />
    </svg>
  )
}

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
          <div className="flex flex-col items-center px-4 pt-16 pb-16 text-center sm:pt-24 sm:pb-28">
            <EmptyCartIllustration />
            <p className="mt-6 text-sm text-foreground">لسّا ما في قطع بالسلة. شو رأيك نلاقي شي إلك؟</p>
            <Link
              to="/products"
              className="btn-effect--stingray mt-5 inline-flex h-9 items-center justify-center gap-3 rounded-[4px] bg-primary px-6 text-xs font-bold text-[#3b1d55] transition hover:bg-[#3b1d55] hover:text-primary focus-visible:ring-3 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:outline-none"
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
                    <div className="flex size-12 items-center justify-center bg-primary text-[#3b1d55]">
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
