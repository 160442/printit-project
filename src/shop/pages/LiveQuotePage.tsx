import { useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate, useParams } from 'react-router'
import { getErrorText } from '@/api/errors'
import { resubmitCustomRequest } from '@/features/services/api/custom-request.api'
import { liveOrdersApi } from '@/shop/features/orders/api/orders.live'
import { liveQuoteApi, type ShippingAddress } from '@/shop/features/quote/api/quote.live'
import { Container, PageHeading } from '@/shop/shared/components/layout'
import { Button } from '@/shop/shared/components/ui/button'
import { Input } from '@/shop/shared/components/ui/input'
import { PageSpinner } from '@/shop/shared/components/ui/spinner'
import { formatLs } from '@/shop/features/products'

const FIELDS: Array<{ name: keyof ShippingAddress; label: string; min: number }> = [
  { name: 'recipientName', label: 'الاسم الكامل', min: 2 },
  { name: 'phone', label: 'رقم الجوال', min: 5 },
  { name: 'city', label: 'المدينة / المحافظة', min: 2 },
  { name: 'details', label: 'الشارع ورقم البناء', min: 4 },
]

/** NEEDS_INFO: the customer completes the details and sends the request back (PATCH multipart). */
function ResubmitForm({ id }: { id: string }) {
  const queryClient = useQueryClient()
  const [description, setDescription] = useState('')
  const [photos, setPhotos] = useState<File[]>([])
  const resubmit = useMutation({
    mutationFn: () =>
      resubmitCustomRequest(id, {
        status: 'SUBMITTED',
        description: description.trim() || undefined,
        photos,
      }),
    onSuccess: () => queryClient.invalidateQueries(),
  })

  return (
    <form
      className="pi-card mb-5 max-w-xl space-y-3 p-6 text-sm"
      onSubmit={(event) => {
        event.preventDefault()
        resubmit.mutate()
      }}
    >
      <label className="block space-y-1">
        <span>الوصف بعد إضافة المعلومات المطلوبة (15 حرفاً على الأقل)</span>
        <textarea
          required
          minLength={15}
          maxLength={5000}
          rows={4}
          className="w-full rounded-md border border-border bg-card p-3"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </label>
      <label className="block space-y-1">
        <span>صور إضافية (اختياري، المجموع 5 كحد أقصى)</span>
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => setPhotos(Array.from(event.target.files ?? []))}
        />
      </label>
      {resubmit.isError && <p className="text-destructive" role="alert">{getErrorText(resubmit.error)}</p>}
      <Button type="submit" disabled={resubmit.isPending}>إعادة إرسال الطلب</Button>
    </form>
  )
}

/** A custom request and its quote, from the real backend. The id is the request id. */
export function LiveQuotePage() {
  const { id = '' } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [address, setAddress] = useState<ShippingAddress>({ recipientName: '', phone: '', city: '', details: '' })

  const request = useQuery({ queryKey: ['request', id], queryFn: () => liveQuoteApi.getRequest(id), staleTime: 0 })
  const quoteId = request.data?.quoteId
  const quote = useQuery({
    queryKey: ['live-quote', quoteId],
    queryFn: () => liveQuoteApi.getQuote(quoteId!),
    enabled: Boolean(quoteId),
  })
  const canDecide = quote.data?.status === 'SENT'
  const shipping = useQuery({
    queryKey: ['shipping', quoteId],
    queryFn: () => liveQuoteApi.previewShipping(quoteId!),
    enabled: Boolean(quoteId) && canDecide,
  })

  const accept = useMutation({
    mutationFn: async () => {
      const order = await liveQuoteApi.accept(quoteId!, address, shipping.data!.shippingFee)
      // If the test payment fails, the tracking page offers to pay again.
      await liveOrdersApi.pay(order.id).catch(() => undefined)
      return order
    },
    onSuccess: (order) => navigate(`/track/${order.id}`),
    onError: () => shipping.refetch(),
  })
  const decline = useMutation({
    mutationFn: () => liveQuoteApi.decline(quoteId!),
    onSuccess: () => queryClient.invalidateQueries(),
  })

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
          title={status === 'REJECTED' ? 'تعذّر تنفيذ الطلب' : 'طلبك قيد المراجعة'}
          description={rejectionReason ?? reviewNote ?? 'سيظهر عرض السعر هنا عند تجهيزه.'}
        />
        {status === 'NEEDS_INFO' && <ResubmitForm id={id} />}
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
