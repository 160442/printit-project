import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { Ruler } from 'lucide-react'
import { Card, CardContent } from '@/shop/shared/components/ui/card'
import { FormField } from '@/shop/shared/components/form/FormField'
import { measurementsSchema, useQuoteStore, type MeasurementsValues } from '@/features/quote'
import { StepActions } from '@/pages/StepActions'

export function RequestMeasurementsPage() {
  const navigate = useNavigate()
  const draftMeasurements = useQuoteStore((state) => state.draft.measurements)
  const setMeasurements = useQuoteStore((state) => state.setMeasurements)

  const form = useForm<MeasurementsValues>({
    resolver: zodResolver(measurementsSchema),
    defaultValues: draftMeasurements as MeasurementsValues,
  })

  const onValid = (values: MeasurementsValues) => {
    setMeasurements(values)
    navigate('/request/usage')
  }

  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-h4 text-foreground">2. قياسات القطعة</h2>
        <p className="mt-1.5 text-caption text-muted-foreground">
          أدخل القياسات بالمليمتر أو السنتيمتر. ما تعرف تقيس؟ اتركها فارغة وسنُقدّرها من الصور.
        </p>

        <form onSubmit={form.handleSubmit(onValid)} className="mt-6 space-y-5">
          <div className="flex items-center gap-3 bg-muted p-4 text-caption text-muted-foreground">
            <Ruler className="size-5 shrink-0 text-foreground" />
            <p>قِس الطول من الأعلى للأسفل، والعرض من اليمين لليسار، والعمق من الأمام للخلف.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField control={form.control} name="width" label="العرض" placeholder="مثال: 120" required inputProps={{ inputMode: 'decimal' }} />
            <FormField control={form.control} name="height" label="الطول" placeholder="مثال: 60" required inputProps={{ inputMode: 'decimal' }} />
            <FormField control={form.control} name="depth" label="العمق" placeholder="مثال: 25" required inputProps={{ inputMode: 'decimal' }} />
            <FormField
              control={form.control}
              name="unit"
              label="الوحدة"
              kind="select"
              required
              options={[
                { value: 'مم', label: 'مليمتر (مم)' },
                { value: 'سم', label: 'سنتيمتر (سم)' },
              ]}
            />
          </div>

          <StepActions backTo="/request/photos" onNext={form.handleSubmit(onValid)} nextLabel="التالي: الاستخدام" />
        </form>
      </CardContent>
    </Card>
  )
}
