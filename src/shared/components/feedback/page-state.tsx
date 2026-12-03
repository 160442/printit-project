import { getErrorMessage } from '@/api/errors'
import { Alert } from '@/shared/components/ui/alert'
import { Button } from '@/shared/components/ui/button'

/** Full-page loading placeholder. */
export function PageLoading() {
  return (
    <div dir="rtl" role="status" className="mx-auto w-full max-w-[1440px] px-5 py-24 text-center text-base font-medium text-brand">
      جاري التحميل...
    </div>
  )
}

/** Full-page error with an optional retry action. */
export function PageError({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  return (
    <div dir="rtl" className="mx-auto w-full max-w-[1440px] space-y-4 px-5 py-24 md:px-10 xl:px-[100px]">
      <Alert variant="error">{getErrorMessage(error)}</Alert>
      {onRetry && (
        <Button type="button" onClick={onRetry} className="h-10 w-40 rounded-sm bg-primary text-[13px] font-medium text-brand hover:bg-primary/90">
          إعادة المحاولة
        </Button>
      )}
    </div>
  )
}
