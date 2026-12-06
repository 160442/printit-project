import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/shop/shared/lib/utils'

const arabicNumber = new Intl.NumberFormat('en-US')

/** 1 … 4 5 6 … 20: always the first, the last and the neighbours of the current page. */
function pageList(page: number, pageCount: number): Array<number | 'gap-start' | 'gap-end'> {
  const pages = new Set([1, pageCount, page - 1, page, page + 1])
  const sorted = [...pages].filter((n) => n >= 1 && n <= pageCount).sort((a, b) => a - b)
  const result: Array<number | 'gap-start' | 'gap-end'> = []
  sorted.forEach((n, index) => {
    const previous = sorted[index - 1]
    if (previous !== undefined && n - previous > 1) result.push(previous === 1 ? 'gap-start' : 'gap-end')
    result.push(n)
  })
  return result
}

const itemClass =
  'inline-flex min-h-11 min-w-11 items-center justify-center border border-border bg-card px-3 text-sm font-bold text-foreground transition hover:border-primary disabled:pointer-events-none disabled:opacity-40'

/** Numbered pager. RTL aware: "previous" points to the right in Arabic. */
export function Pagination({
  page,
  pageCount,
  onPageChange,
  className,
}: {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  className?: string
}) {
  if (pageCount <= 1) return null

  return (
    <nav aria-label="التنقل بين الصفحات" className={cn('flex flex-wrap items-center justify-center gap-2', className)}>
      <button
        type="button"
        className={itemClass}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="الصفحة السابقة"
      >
        <ChevronRight className="size-4 rtl:rotate-0 ltr:rotate-180" aria-hidden />
      </button>

      {pageList(page, pageCount).map((item) =>
        typeof item === 'number' ? (
          <button
            key={item}
            type="button"
            className={cn(itemClass, item === page && 'border-primary bg-primary text-[#3b1d55]')}
            aria-current={item === page ? 'page' : undefined}
            aria-label={`الصفحة ${item}`}
            onClick={() => onPageChange(item)}
          >
            {arabicNumber.format(item)}
          </button>
        ) : (
          <span key={item} aria-hidden className="px-1 text-muted-foreground">
            …
          </span>
        ),
      )}

      <button
        type="button"
        className={itemClass}
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
        aria-label="الصفحة التالية"
      >
        <ChevronLeft className="size-4 rtl:rotate-0 ltr:rotate-180" aria-hidden />
      </button>
    </nav>
  )
}
