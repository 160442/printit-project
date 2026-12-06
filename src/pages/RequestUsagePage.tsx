import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { Card, CardContent } from '@/shop/shared/components/ui/card'
import { FormField } from '@/shop/shared/components/form/FormField'
import { usageSchema, useQuoteStore, type UsageValues } from '@/features/quote'
import { StepActions } from '@/pages/StepActions'

export function RequestUsagePage() {
  const navigate = useNavigate()
  const draft = useQuoteStore((state) => state.draft)
  const setUsage = useQuoteStore((state) => state.setUsage)

  const form = useForm<UsageValues>({
    resolver: zodResolver(usageSchema),
    defaultValues: { usage: draft.usage, notes: draft.notes },
  })

  const onValid = (values: UsageValues) => {
    setUsage({ usage: values.usage, notes: values.notes ?? '' })
    navigate('/request/review')
  }

  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-h4 text-foreground">3. الاستخدام والتفاصيل</h2>
        <p className="mt-1.5 text-caption text-muted-foreground">
          اذكر نوع الجهاز ومتى استُخدمت القطعة، وأي ملاحظة تساعدنا نفهم المطلوب.
        </p>

        <form onSubmit={form.handleSubmit(onValid)} className="mt-6 space-y-5">
          <FormField
            control={form.control}
            name="usage"
            label="نوع الجهاز / الاستخدام"
            placeholder="مثال: غسالة LG علوية، منزلية"
            required
          />
          <FormField
            control={form.control}
            name="notes"
            label="ملاحظات إضافية"
            kind="textarea"
            placeholder="اللون، سنة الصنع، أي تفاصيل مهمة…"
            hint="اختياري — حتى 500 حرف"
          />

          <StepActions backTo="/request/measurements" onNext={form.handleSubmit(onValid)} nextLabel="التالي: المراجعة" />
        </form>
      </CardContent>
    </Card>
  )
}
