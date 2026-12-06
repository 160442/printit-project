import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef } from 'react'
import { useForm, useWatch, type FieldErrors } from 'react-hook-form'
import { z } from 'zod'
import { Landmark, ShoppingBag } from 'lucide-react'
import { Navigate, useLocation } from 'react-router'
import { useAuthStore } from '@/features/auth'
import { getErrorText } from '@/api/errors'
import { Alert } from '@/shared/components/ui/alert'
import { env } from '@/shared/lib/env'
import { Container } from '@/shop/shared/components/layout'
import { selectCartTotal, useCartStore } from '@/features/cart'
import { CheckoutSummary, PaymentMethodPicker, useCheckout } from '@/features/orders'
import { Button } from '@/shop/shared/components/ui/button'
import { Checkbox } from '@/shop/shared/components/ui/checkbox'
import { EmptyState } from '@/shop/shared/components/ui/empty-state'
import { FormField } from '@/shop/shared/components/form/FormField'
import { PHONE_ERROR, isSyrianPhone, toWesternDigits } from '@/shop/shared/lib/validation'

const FORM_ID = 'checkout-form'

/** Same order as on screen: on an invalid submit the first field *shown* gets the focus. */
const FIELD_ORDER = [
  'fullName',
  'phone',
  'city',
  'district',
  'address',
  'notes',
  'cardNumber',
  'cardExpiry',
  'cardCvv',
  'terms',
] as const

/** The two steps sit in their own softly framed boxes inside the white form card. */
const sectionClass = 'space-y-4 rounded-[10px] border border-[#eceef6] p-4 sm:p-5'

const onlyDigits = (value: string) => toWesternDigits(value).replace(/\D/g, '')
const formatCardNumber = (value: string) =>
  onlyDigits(value).slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
const formatExpiry = (value: string) => {
  const western = toWesternDigits(value)
  let digits = onlyDigits(western)
  // "1/" or a first digit of 2-9 can only be a one-digit month.
  if (/^\d\/$/.test(western) || /^[2-9]/.test(digits)) digits = `0${digits}`
  // A four-digit year (MM/YYYY) is shortened to YY.
  if (digits.length >= 6) digits = digits.slice(0, 2) + digits.slice(4, 6)
  if (digits.length <= 2) return digits
  return `${digits.slice(0, 2)}/${digits.slice(2)}`
}
const formatCvv = (value: string) => onlyDigits(value).slice(0, 4)

/** Accepts Arabic-Indic digits (0944…) too and keeps only digits, + and spaces. */
const formatPhone = (value: string) => toWesternDigits(value).replace(/[^\d+\s]/g, '').slice(0, 16)

function isExpiryValid(value: string): boolean {
  const match = /^(\d{2})\/(\d{2}|20\d{2})$/.exec(value)
  if (!match) return false
  const month = Number(match[1])
  const year = 2000 + (Number(match[2]) % 100)
  if (month < 1 || month > 12) return false
  // A card is valid through the last day of its expiry month.
  return new Date(year, month, 0, 23, 59, 59) >= new Date()
}

const checkoutSchema = z
  .object({
    fullName: z.string().min(3, 'أدخل الاسم الكامل'),
    phone: z.string().refine(isSyrianPhone, PHONE_ERROR),
    city: z.string().min(2, 'أدخل المدينة أو المحافظة'),
    district: z.string().min(2, 'أدخل الحي'),
    address: z.string().min(5, 'أدخل الشارع ورقم البناء'),
    notes: z.string().optional(),
    paymentMethod: z.enum(['card', 'transfer', 'cod']),
    cardNumber: z.string().optional(),
    cardExpiry: z.string().optional(),
    cardCvv: z.string().optional(),
    terms: z.boolean().refine((accepted) => accepted, 'يجب الموافقة على الشروط للمتابعة'),
  })
  .superRefine((values, ctx) => {
    if (values.paymentMethod !== 'card') return
    if (onlyDigits(values.cardNumber ?? '').length !== 16) {
      ctx.addIssue({ code: 'custom', path: ['cardNumber'], message: 'رقم البطاقة يتكون من 16 رقماً' })
    }
    if (!isExpiryValid(values.cardExpiry ?? '')) {
      ctx.addIssue({ code: 'custom', path: ['cardExpiry'], message: 'تاريخ غير صالح (شهر/سنة)' })
    }
    if (!/^\d{3,4}$/.test(values.cardCvv ?? '')) {
      ctx.addIssue({ code: 'custom', path: ['cardCvv'], message: 'رمز الأمان من 3 أو 4 أرقام' })
    }
  })

type CheckoutValues = z.infer<typeof checkoutSchema>

export function CheckoutPage() {
  const items = useCartStore((state) => state.items)
  const subtotal = useCartStore(selectCartTotal)
  const checkout = useCheckout()
  const location = useLocation()
  const user = useAuthStore((state) => state.user)
  const isInitializing = useAuthStore((state) => state.isInitializing)

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    // Focus is handled by `onInvalid` below, in visual order.
    shouldFocusError: false,
    defaultValues: {
      fullName: '',
      phone: '',
      city: '',
      district: '',
      address: '',
      notes: '',
      paymentMethod: 'card',
      cardNumber: '',
      cardExpiry: '',
      cardCvv: '',
      terms: false,
    },
  })
  const paymentMethod = useWatch({ control: form.control, name: 'paymentMethod' })
  const errorRef = useRef<HTMLDivElement>(null)

  // A failed submit must be noticed even when the customer is looking at the bottom of the form.
  useEffect(() => {
    if (checkout.isError) errorRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [checkout.isError])

  // With the real backend the order belongs to a signed-in customer (cart is kept meanwhile).
  if (!env.useMockApi && !user) {
    return isInitializing ? null : <Navigate to="/login" replace state={{ from: location }} />
  }

  if (items.length === 0 || subtotal === 0) {
    return (
      <Container className="py-14">
        <EmptyState
          icon={<ShoppingBag className="size-7" />}
          title="لا يوجد ما يدفع"
          description="أضف قطعاً إلى السلة قبل إتمام الطلب."
          actionLabel="تصفح القطع"
          actionTo="/products"
        />
      </Container>
    )
  }

  const onInvalid = (errors: FieldErrors<CheckoutValues>) => {
    const first = FIELD_ORDER.find((name) => errors[name])
    if (first) form.setFocus(first)
  }

  // Card details are validated here but deliberately never sent to our API.
  const onSubmit = form.handleSubmit((values) => {
    checkout.mutate({
      fullName: values.fullName,
      phone: values.phone,
      city: values.city,
      district: values.district,
      address: values.address,
      notes: values.notes,
      paymentMethod: values.paymentMethod,
    })
  }, onInvalid)

  const termsError = form.formState.errors.terms?.message

  return (
    <Container className="pt-10 pb-16 sm:pt-14 sm:pb-24">
      <h1 className="text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">آخر التفاصيل، وبنبدأ.</h1>
      <p className="mt-3 text-xs text-muted-foreground">راجع عنوانك، واختار طريقة الدفع المناسبة إلك.</p>

      {checkout.isError && (
        <div ref={errorRef} className="mt-6 space-y-3">
          <Alert variant="error">
            <strong className="block">تعذّر إتمام الطلب</strong>
            {getErrorText(checkout.error)}
          </Alert>
          <Button
            type="button"
            variant="outline"
            disabled={checkout.isPending || !checkout.variables}
            onClick={() => checkout.variables && checkout.mutate(checkout.variables)}
          >
            إعادة المحاولة
          </Button>
        </div>
      )}

      <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        <form
          id={FORM_ID}
          onSubmit={onSubmit}
          className="pi-card space-y-4 p-4 sm:p-6 [&_label]:text-xs [&_label]:font-bold"
          noValidate
        >
          <section className={sectionClass}>
            <h2 className="text-lg font-bold text-foreground">1 · عنوان التوصيل</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField control={form.control} name="fullName" label="الاسم الكامل" placeholder="أحمد محمد" required />

              <FormField
                control={form.control}
                name="phone"
                label="رقم الهاتف المؤكّد"
                type="tel"
                placeholder="09xx xxx xxx"
                format={formatPhone}
                required
                inputProps={{ dir: 'ltr', autoComplete: 'tel', inputMode: 'tel' }}
              />

              <FormField control={form.control} name="city" label="المدينة / المحافظة" placeholder="دمشق" required />
              <FormField control={form.control} name="district" label="الحي" placeholder="المزة" required />
            </div>

            <FormField control={form.control} name="address" label="الشارع ورقم البناء" placeholder="شارع الجلاء · بناء 12" required />
            <FormField control={form.control} name="notes" label="تفاصيل إضافية (اختياري)" placeholder="الطابق الرابع · مقابل الصيدلية" />
          </section>

          <section className={sectionClass}>
            <h2 className="text-lg font-bold text-foreground">2 · طريقة الدفع</h2>

            <PaymentMethodPicker
              value={paymentMethod}
              // The real API only takes the (test) card payment for now; see README, "تكامل الدفع".
              unavailable={env.useMockApi ? [] : ['transfer', 'cod']}
              onChange={(value) => form.setValue('paymentMethod', value, { shouldValidate: form.formState.isSubmitted })}
            />

            {paymentMethod === 'card' && (
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="cardNumber"
                  label="رقم البطاقة"
                  placeholder="•••• •••• •••• ••••"
                  format={formatCardNumber}
                  inputProps={{ dir: 'ltr', autoComplete: 'cc-number', inputMode: 'numeric' }}
                />
                <FormField
                  control={form.control}
                  name="cardExpiry"
                  label="تاريخ الانتهاء"
                  placeholder="MM/YY"
                  format={formatExpiry}
                  inputProps={{ dir: 'ltr', autoComplete: 'cc-exp', inputMode: 'numeric' }}
                />
                <FormField
                  control={form.control}
                  name="cardCvv"
                  label="رمز الأمان"
                  placeholder="•••"
                  format={formatCvv}
                  inputProps={{ dir: 'ltr', autoComplete: 'cc-csc', inputMode: 'numeric' }}
                />
              </div>
            )}

            {paymentMethod === 'transfer' && env.useMockApi && (
              <div className="flex items-start gap-3 rounded-[8px] bg-muted p-4 text-xs leading-loose text-muted-foreground">
                <Landmark className="mt-0.5 size-5 shrink-0 text-foreground" aria-hidden />
                <p>
                  هذا خيار تجريبي محلي فقط؛ لا تُنشأ حوالة مصرفية فعلية من هذه النسخة.
                </p>
              </div>
            )}

            {!env.useMockApi && paymentMethod === 'card' && (
              <p role="status" className="rounded-lg bg-muted p-3 text-xs leading-relaxed text-muted-foreground">
                لا تُدخلي بيانات بطاقة حقيقية هنا. حقول البطاقة للتحقق التجريبي فقط ولا تُرسل إلى الخادم؛ بعد إنشاء الطلب ستجدين زر الدفع التجريبي في صفحة التتبع.
              </p>
            )}

            <p className="text-xs leading-relaxed text-muted-foreground">
              {env.useMockApi
                ? 'خيارات الدفع في هذا الوضع تجريبية ولا تنفّذ تحويلاً أو تحصيلاً حقيقياً.'
                : 'التحويل البنكي والدفع عند الاستلام غير مدعومين من واجهة API الحالية؛ المتاح هو إنشاء الطلب ثم تجربة الدفع من صفحة التتبع.'}
            </p>
          </section>

          <div className="px-1 pt-1">
            <label className="flex cursor-pointer items-center gap-2 !text-xs !font-bold text-foreground">
              <Checkbox aria-invalid={!!termsError} {...form.register('terms')} />
              <span>أوافق على شروط الخدمة وسياسة الرجوع، وراجعت مواصفات وملاءمة القطعة.</span>
            </label>
            {termsError && (
              <p className="mt-1.5 text-xs text-red-600" role="alert">
                {termsError}
              </p>
            )}
          </div>
        </form>

        <CheckoutSummary formId={FORM_ID} pending={checkout.isPending} />
      </div>
    </Container>
  )
}
