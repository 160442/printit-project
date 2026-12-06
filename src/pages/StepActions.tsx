import { Link } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/shop/shared/components/ui/button'
import { Spinner } from '@/shop/shared/components/ui/spinner'

export function StepActions({
  backTo,
  nextLabel = 'التالي',
  nextDisabled,
  onNext,
  pending,
}: {
  backTo: string
  nextLabel?: string
  nextDisabled?: boolean
  onNext: () => void
  pending?: boolean
}) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
      <Button variant="ghost" render={<Link to={backTo} />}>
        <ArrowRight className="size-4" />
        رجوع
      </Button>
      <Button onClick={onNext} disabled={nextDisabled || pending} size="lg">
        {pending ? <Spinner label="جاري الإرسال" /> : nextLabel}
        {!pending && <ArrowLeft className="size-4" />}
      </Button>
    </div>
  )
}
