import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router'
import { getErrorText } from '@/api/errors'
import { ResubmitRequestForm } from '@/features/quote/components/ResubmitRequestForm'
import { useLiveQuote } from '@/features/quote/hooks/useLiveQuote'
import { type ShippingAddress } from '@/features/quote/api/quote.live'
import { Container, PageHeading } from '@/shop/shared/components/layout'
import { Button } from '@/shop/shared/components/ui/button'
import { Input } from '@/shop/shared/components/ui/input'
import { PageSpinner } from '@/shop/shared/components/ui/spinner'
import { formatLs } from '@/features/products'

const FIELDS: Array<{ name: keyof ShippingAddress; label: string; min: number }> = [
  { name: 'recipientName', label: 'الاسم الكامل', min: 2 },
  { name: 'phone', label: 'رقم الجوال', min: 5 },
  { name: 'city', label: 'المدينة / المحافظة', min: 2 },
  { name: 'details', label: 'الشارع ورقم البناء', min: 4 },
]

/** A custom request and its quote, from the real backend. The id is the request id. */
export function LiveQuotePage() {
  const { id = '' } = useParams<{ id: string }>()
  const [address, setAddress] = useState<ShippingAddress>({ recipientName: '', phone: '', city: '', details: '' })
  const { request, quote, canDecide, shipping, accept, decline } = useLiveQuote(id, address)

  if (request.isLoading || quote.isLoading) {
    return (
      <Container className="py-16">
        <PageSpinner />
      </Container>
    )
  }

  if (!request.data) {
    return (
      <Container className="pt-10 pb-16">
        <PageHeading title="ما لقينا هذا العرض." description="تأكد من الرابط، أو ابدأ طلباً جديداً." />
        <Button render={<Link to="/login" />}>تسجيل الدخول</Button>
      </Container>
    )
  }

  const data = quote.data
  if (!data) {
    const { status, reviewNote, rejectionReason } = request.data
    return (
      <Container className="pt-10 pb-16">
        <PageHeading
          title={
            status === 'REJECTED'
              ? 'تعذّر تنفيذ الطلب'
              : status === 'NEEDS_INFO'
                ? 'نحتاج منك معلومات إضافية'
                : 'طلبك قيد المراجعة'
          }
          description={rejectionReason ?? reviewNote ?? 'سيظهر عرض السعر هنا عند تجهيزه.'}
        />
        {status === 'NEEDS_INFO' && <ResubmitRequestForm id={id} request={request.data} />}
        <Button render={<Link to="/orders" />}>طلباتي</Button>
      </Container>
    )
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    accept.mutate()
  }

  return (
    <Container className="pt-10 pb-16 sm:pt-14">
      <PageHeading title="عرض السعر جاهز." description={request.data.title} />

      <section className="pi-card max-w-xl space-y-3 p-6 text-sm">
        <p className="flex justify-between"><span>سعر القطعة</span><b>{formatLs(Number(data.unitPrice))}</b></p>
        <p className="flex justify-between"><span>الكمية</span><b>{data.quantity}</b></p>
        <p className="flex justify-between"><span>الخامة</span><b>{data.material}</b></p>
        {shipping.data && (
          <>
            <p className="flex justify-between"><span>التوصيل</span><b>{formatLs(Number(shipping.data.shippingFee))}</b></p>
            <p className="flex justify-between text-lg"><span>الإجمالي</span><b>{formatLs(Number(shipping.data.total))}</b></p>
          </>
        )}
        {!canDecide && <p>{data.status === 'ACCEPTED' ? 'تم قبول العرض' : 'العرض لم يعد متاحاً'}</p>}
        {data.status === 'ACCEPTED' && <Link to="/orders" className="underline">متابعة الطلب من طلباتي</Link>}
      </section>

      {canDecide && (
        <form onSubmit={submit} className="pi-card mt-5 max-w-xl space-y-3 p-6">
          {FIELDS.map((field) => (
            <label key={field.name} className="block space-y-1 text-sm">
              <span>{field.label}</span>
              <Input
                required
                minLength={field.min}
                value={address[field.name]}
                onChange={(event) => setAddress({ ...address, [field.name]: event.target.value })}
              />
            </label>
          ))}
          {(accept.isError || decline.isError) && (
            <p className="text-sm text-destructive" role="alert">{getErrorText(accept.error ?? decline.error)}</p>
          )}
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={!shipping.data || accept.isPending}>قبول العرض</Button>
            <Button type="button" variant="outline" disabled={decline.isPending} onClick={() => decline.mutate()}>رفض العرض</Button>
          </div>
        </form>
      )}
    </Container>
  )
}
