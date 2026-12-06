import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { Card, CardContent } from '@/shop/shared/components/ui/card'
import { FormField } from '@/shop/shared/components/form/FormField'
import { contactSchema, QuoteSummaryCard, useQuoteStore, type ContactValues } from '@/features/quote'
import { StepActions } from '@/pages/StepActions'

export function RequestReviewPage() {
  const navigate = useNavigate()
  const draft = useQuoteStore((state) => state.draft)
  const setContact = useQuoteStore((state) => state.setContact)

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: draft.name,
      phone: draft.phone,
      brand: draft.brand,
      model: draft.model,
    },
  })

  const onValid = (values: ContactValues) => {
    setContact(values)
    navigate('/request/confirmation')
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-h4 text-foreground">4. مراجعة الطلب</h2>
        <p className="mt-1.5 text-caption text-muted-foreground">تأكد من البيانات، ثم أضف طريقة التواصل معك.</p>
      </div>

      <QuoteSummaryCard draft={draft} />

      <Card>
        <CardContent className="p-6">
          <h3 className="mb-5 text-sm font-bold text-foreground">بيانات التواصل</h3>
          <form onSubmit={form.handleSubmit(onValid)} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField control={form.control} name="name" label="الاسم" placeholder="أحمد" required />
              <FormField
                control={form.control}
                name="phone"
                label="رقم الجوال"
                type="tel"
                placeholder="09xx xxx xxx"
                required
                inputProps={{ inputMode: 'tel' }}
              />
              <FormField control={form.control} name="brand" label="البراند" placeholder="LG" required />
              <FormField control={form.control} name="model" label="موديل الجهاز" placeholder="LG-F10V9" required />
            </div>
            <StepActions backTo="/request/usage" onNext={form.handleSubmit(onValid)} nextLabel="التالي: التأكيد" />
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
