import { ORDER_REVIEW_COPY as COPY } from '../constants/order-review'
import { useFilePreviewUrl } from '../hooks/use-file-preview-url'
import type { OrderReviewSummary as Summary } from '../utils/order-review.utils'

function ReviewImage({ file, number }: { file: File; number: number }) {
  const url = useFilePreviewUrl(file)
  return (
    <li>
      <img
        src={url ?? undefined}
        alt={`${COPY.imageAlt} ${number}`}
        width={160}
        height={160}
        loading="lazy"
        decoding="async"
        className="size-40 rounded-sm bg-card object-cover"
      />
    </li>
  )
}

function Field({ label, value, ltr }: { label: string; value: string; ltr?: boolean }) {
  return (
    <div className="border-b border-[#a49ea9] dark:border-border pb-3">
      <dt className="text-[19px] leading-[1.45] font-bold text-foreground">{label}</dt>
      <dd dir={ltr ? 'ltr' : undefined} className={`mt-2 text-base font-medium text-[#6f5d7f] dark:text-muted-foreground ${ltr ? 'text-end' : ''}`}>
        {value}
      </dd>
    </div>
  )
}

/** Uploaded images (160×160) and the two-column order summary built from the real draft. */
export function OrderReviewSummary({ summary, images }: { summary: Summary; images: File[] }) {
  return (
    <div>
      <ul className="flex flex-wrap gap-5">
        {images.map((file, index) => (
          <ReviewImage key={`${file.name}:${file.size}:${file.lastModified}`} file={file} number={index + 1} />
        ))}
      </ul>

      <dl className="mt-8 grid gap-x-9 gap-y-[25px] md:grid-cols-2">
        <Field label={COPY.orderType} value={summary.orderType} />
        <Field label={COPY.dimensions} value={summary.dimensions} ltr />
        <Field label={COPY.material} value={summary.material} />
        <Field label={COPY.color} value={summary.color} />
        <Field label={COPY.notes} value={summary.notes} />
      </dl>
    </div>
  )
}
