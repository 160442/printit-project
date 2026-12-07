import { cn } from '@/shared/lib/utils'
import { useTranslation } from '@/shared/hooks/useTranslation'

interface SectionSkeletonProps {
  /** How many placeholder blocks to draw. */
  count: number
  /** Grid classes for the blocks, same as the real section uses. */
  className: string
  /** Height classes of one block. */
  blockClassName?: string
}

/** Placeholder shown while one section is waiting for its own request. */
export function SectionSkeleton({ count, className, blockClassName }: SectionSkeletonProps) {
  const { t } = useTranslation()

  return (
    <div className={className} role="status" aria-label={t.home.loading}>
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className={cn('animate-pulse rounded-2xl bg-muted/80', blockClassName ?? 'h-56')}
        />
      ))}
    </div>
  )
}
