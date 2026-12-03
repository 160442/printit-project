import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Checkbox } from '@/shop/shared/components/ui/checkbox'
import { Card, CardContent } from '@/shop/shared/components/ui/card'
import { Label } from '@/shop/shared/components/ui/label'
import { QuoteSummaryCard, useQuoteStore, useSubmitQuote } from '@/shop/features/quote'
import { StepActions } from './StepActions'

export function RequestConfirmationPage() {
  const [agreed, setAgreed] = useState(false)
  const draft = useQuoteStore((state) => state.draft)
  const submit = useSubmitQuote()

  return (
    <div className="space-y-5">
      <div className="border-s-4 border-[#ffcc09] bg-[#fff6cc] p-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-foreground" />
          <div>
            <h2 className="text-h4 text-foreground">5. تأكيد إرسال الطلب</h2>
            <p className="mt-1.5 text-caption text-muted-foreground">
              راجع بياناتك وأرسل الطلب. سنتواصل معك على {draft.phone || 'جوالك'} خلال 24 ساعة بعرض السعر.
            </p>
          </div>
        </div>
      </div>

      <QuoteSummaryCard draft={draft} />

      <Card>
        <CardContent className="p-6">
          <label className="flex cursor-pointer items-start gap-3">
            <Checkbox checked={agreed} onChange={(event) => setAgreed(event.target.checked)} className="mt-0.5" />
            <span>
              <Label className="cursor-pointer">أوافق على شروط الاستخدام وسياسة الخصوصية</Label>
              <span className="mt-1 block text-caption text-muted-foreground">
                سنستخدم بياناتك للتواصل بشأن هذا الطلب فقط.
              </span>
            </span>
          </label>

          <StepActions
            backTo="/request/review"
            onNext={() => submit.mutate(draft)}
            nextLabel="إرسال الطلب"
            nextDisabled={!agreed}
            pending={submit.isPending}
          />
        </CardContent>
      </Card>
    </div>
  )
}
