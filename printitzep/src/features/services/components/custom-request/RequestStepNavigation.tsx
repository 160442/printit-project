import { ArrowLeftIcon } from '@/shared/components/icons/ArrowLeftIcon'
import { Button } from '@/shared/components/ui/button'
import { REQUEST_PHOTOS_COPY as COPY } from '../../constants/request-photos'

interface RequestStepNavigationProps {
  onBack: () => void
  onNext: () => void
}

const navButton = 'min-h-12 rounded-none px-6 py-3 text-base/6 font-bold'

/**
 * Divider + "Previous" (text only) and "Next" (filled, left arrow) controls
 * shared by the request flow cards. Previous comes first, so in RTL it sits
 * at the right end and Next at the left end, as in Figma.
 */
export function RequestStepNavigation({ onBack, onNext }: RequestStepNavigationProps) {
  return (
    <div className="mt-10 flex items-center justify-between border-t border-brand/15 pt-6">
      <Button
        type="button"
        variant="ghost"
        onClick={onBack}
        className={`${navButton} text-brand hover:bg-brand/5`}
      >
        {COPY.previous}
      </Button>
      <Button
        type="button"
        onClick={onNext}
        className={`${navButton} gap-3 bg-brand text-brand-foreground hover:bg-brand/90`}
      >
        {COPY.next}
        <ArrowLeftIcon className="size-5 rtl:rotate-0 ltr:rotate-180" />
      </Button>
    </div>
  )
}
