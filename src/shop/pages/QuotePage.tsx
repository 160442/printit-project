import { Link, useParams } from 'react-router'
import { ArrowLeft, CalendarClock, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { Container, PageHeading } from '@/shop/shared/components/layout'
import { useQuote } from '@/shop/features/quote'
import { Button } from '@/shop/shared/components/ui/button'
import { PageSpinner } from '@/shop/shared/components/ui/spinner'
import { useToast } from '@/shop/shared/components/ui/toast'
import { formatPrice } from '@/shop/shared/lib/utils'

export function QuotePage() {
  const { id } = useParams<{ id: string }>()
  const { data: quote, isLoading } = useQuote(id)
  const { toast } = useToast()

  if (isLoading) {
    return (
      <Container className="py-16">
        <PageSpinner />
      </Container>
    )
  }

  if (!quote) {
    return (
      <Container className="pt-10 pb-16 sm:pt-14">
        <PageHeading eyebrow="عرض السعر" title="ما لقينا هذا العرض." description="تأكد من الرابط، أو ابدأ طلباً جديداً." />
        <Button render={<Link to="/request/photos" />}>
          طلب جديد
          <ArrowLeft className="size-4" />
        </Button>
      </Container>
    )
  }

  return (
    <div>
      <Container className="pt-10 pb-16 sm:pt-14 sm:pb-24">
        <PageHeading
          eyebrow={`عرض السعر ${quote.id}`}
          title="عرض السعر جاهز."
          description={`${quote.partName} · صالح حتى ${quote.validUntil}`}
        />

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <section className="border border-border bg-card p-6">
            <h2 className="text-lg font-bold text-foreground">تفصيل التكلفة</h2>
            <p className="mt-1.5 text-xs text-muted-foreground">كل البنود واضحة، بدون رسوم مخفية.</p>

            <dl className="mt-5">
              {quote.lines.map((line) => (
                <div key={line.label} className="flex items-center justify-between border-b border-border py-3.5 text-sm">
                  <dt className="text-muted-foreground">{line.label}</dt>
                  <dd className="font-bold text-foreground">{formatPrice(line.amount)}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex items-center justify-between bg-muted p-4">
              <span className="text-sm font-bold text-foreground">الإجمالي</span>
              <span className="text-2xl font-extrabold text-foreground">{formatPrice(quote.total)}</span>
            </div>
          </section>

          <aside className="space-y-3 bg-muted p-6">
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarClock className="size-4 text-foreground" aria-hidden />
              ينتهي العرض في {quote.validUntil}
            </p>
            <Button
              className="w-full"
              render={<Link to="/checkout" />}
              onClick={() => toast({ title: 'تم قبول العرض', description: 'تابع إتمام الطلب والدفع' })}
            >
              <CheckCircle2 className="size-4" />
              قبول العرض
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => toast({ title: 'تم رفض العرض', description: 'نبقي بيانات طلبك محفوظة', variant: 'info' })}
            >
              <XCircle className="size-4" />
              رفض العرض
            </Button>
            <Button variant="ghost" className="w-full" render={<Link to="/request/photos" />}>
              <RotateCcw className="size-4" />
              طلب تعديل على القطعة
            </Button>
            <p className="pt-2 text-center text-xs text-muted-foreground">
              عندك استفسار؟{' '}
              <Link to="/contact" className="font-bold text-foreground hover:underline">
                تواصل معنا
              </Link>
            </p>
          </aside>
        </div>
      </Container>
    </div>
  )
}
