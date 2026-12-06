import { Link } from 'react-router'
import { ArrowLeftIcon } from '@/shared/components/icons/arrow-left-icon'
import { cn } from '@/shared/lib/utils'
import { ROUTES } from '@/shared/lib/routes'
import { SERVICES_SHOWCASE_COPY as COPY } from '@/features/services/constants/service-showcase'
import type { ServiceShowcaseItem } from '@/features/services/constants/service-showcase'

interface ServiceShowcaseSectionProps {
  item: ServiceShowcaseItem
  /** Image on the right (RTL start) when true, on the left when false. */
  imageFirst: boolean
  /** First section uses the larger type scale and the 4px image radius. */
  featured?: boolean
}

/**
 * One editorial row of the Services showcase: 568×288 image + 568px text.
 * The page is `dir="rtl"`, so the first DOM child sits on the right.
 * On mobile the image always stacks above the text.
 */
export function ServiceShowcaseSection({
  item,
  imageFirst,
  featured = false,
}: ServiceShowcaseSectionProps) {
  const { category, heading, description, examples, image, imageAlt } = item

  return (
    <article
      data-service={item.id}
      className="flex flex-col gap-6 border-b border-border py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12 xl:gap-20"
    >
      <img
        src={image}
        alt={imageAlt}
        width={568}
        height={288}
        loading={featured ? 'eager' : 'lazy'}
        fetchPriority={featured ? 'high' : 'auto'}
        decoding="async"
        className={cn(
          'aspect-[568/288] w-full max-w-full object-cover lg:min-w-0 lg:flex-1 lg:basis-0 lg:max-w-[568px]',
          'rounded-[25px]',
          !imageFirst && 'lg:order-2',
        )}
      />

      <div
        className={cn(
          'flex w-full min-w-0 flex-col justify-center text-start lg:min-h-[226px] lg:flex-1 lg:basis-0 lg:max-w-[568px]',
          item.id === 'professional-components' ? 'gap-[17px]' : 'gap-4',
          !imageFirst && 'lg:order-1',
        )}
      >
        {category && (
          <p
            className={cn(
              'text-foreground',
              featured ? 'text-[13px] leading-[1.45] font-medium' : 'text-sm leading-5',
            )}
          >
            {category}
          </p>
        )}
        <h2
          className={cn(
            'font-bold text-foreground',
            featured ? 'text-[33px] leading-[1.45]' : 'text-[30px] leading-9',
          )}
        >
          {heading}
        </h2>
        <p
          className={cn(
            'text-foreground',
            featured ? 'text-[19px] leading-[1.45] font-medium' : 'text-lg leading-8',
          )}
        >
          {description}
        </p>
        <p
          className={cn(
            'text-foreground',
            featured ? 'text-[13px] leading-[1.45] font-medium' : 'text-sm leading-5',
          )}
        >
          {examples}
        </p>

        <Link
          to={ROUTES.customRequest}
          className="mt-2 inline-flex h-10 w-fit min-w-40 items-center justify-center gap-2 rounded-sm bg-brand px-6 text-[13px] font-medium text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {COPY.cta}
          <ArrowLeftIcon className="size-4 rtl:rotate-0 ltr:rotate-180" />
        </Link>
      </div>
    </article>
  )
}
