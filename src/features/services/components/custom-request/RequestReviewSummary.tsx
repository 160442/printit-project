import { ImageIcon } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import { REQUEST_REVIEW_COPY as COPY } from '../../constants/request-review'
import { useFilePreviewUrl } from '../../hooks/use-file-preview-url'
import type { RequestReviewSummaryData } from '../../utils/request-review.utils'

function Field({
  label,
  value,
  ltr,
  className,
}: {
  label: string
  value: string
  ltr?: boolean
  className?: string
}) {
  return (
    <div className={cn('space-y-1 border-b pb-3', className)}>
      <dt className="text-sm">{label}</dt>
      <dd dir={ltr ? 'ltr' : undefined} className={cn('text-base/6 font-bold', ltr && 'text-end')}>
        {value}
      </dd>
    </div>
  )
}

/** Image preview + the order details grid. Shows the user's real uploaded image. */
export function RequestReviewSummary({
  summary,
  frontImage,
}: {
  summary: RequestReviewSummaryData
  frontImage: File | null
}) {
  const previewUrl = useFilePreviewUrl(frontImage)

  return (
    <div className="space-y-6">
      <div className="flex size-20 items-center justify-center overflow-hidden bg-muted/60">
        {previewUrl ? (
          <img src={previewUrl} alt={COPY.imageAlt} className="size-full object-cover" />
        ) : (
          <ImageIcon className="size-6 text-muted-foreground" aria-hidden="true" />
        )}
      </div>

      <dl className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field label={COPY.requestType} value={summary.requestType} />
        <Field label={COPY.dimensions} value={summary.dimensions} ltr />
        <Field label={COPY.material} value={summary.material} />
        <Field label={COPY.color} value={summary.color} />
        <Field label={COPY.notes} value={summary.notes} className="sm:col-start-1" />
      </dl>
    </div>
  )
}
