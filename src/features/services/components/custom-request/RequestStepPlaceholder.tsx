import { ArrowRight } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'

/**
 * Stand-in for the stages that are built in later phases (Measurements,
 * Usage & Material, Review & Submit). It only proves that the draft survives
 * navigation between stages.
 */
export function RequestStepPlaceholder({ onBack }: { onBack: () => void }) {

  return (
    <div className="space-y-4 py-6">
      <h2 className="text-2xl font-extrabold">هذه المرحلة قيد التجهيز</h2>
      <p className="text-muted-foreground">بياناتك وصورك محفوظة، ويمكنك الرجوع إلى مرحلة الصور في أي وقت.</p>
      <Button type="button" variant="outline" size="lg" onClick={onBack}>
        <ArrowRight className="rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
        السابق: الاستخدام والخامة
      </Button>
    </div>
  )
}
