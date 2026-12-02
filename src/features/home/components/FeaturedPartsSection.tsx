import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { Container } from '@/shared/components/layout/Container'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { ROUTES } from '@/shared/lib/routes'
import { cn } from '@/shared/lib/utils'
import { useFeaturedParts } from '../hooks/useHomeData'
import { PartCard } from './PartCard'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { SectionSkeleton } from './SectionSkeleton'

/**
 * "أشياء صغيرة، فرق كبير": a masonry gallery of parts. The point is to pull the
 * visitor into the parts library, so every tile reacts to hover and offers
 * "details" / "add to cart" right on the picture.
 */
export function FeaturedPartsSection() {
  const { t } = useTranslation()
  const { parts } = t.home
  const { data, isPending } = useFeaturedParts()

  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-8">
        <Reveal>
          <SectionHeading
            title={parts.title}
            subtitle={parts.subtitle}
            action={
              <Link
                to={ROUTES.library}
                className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'group')}
              >
                {parts.all}
                <ArrowLeft className="transition-transform rtl:group-hover:-translate-x-1 ltr:-scale-x-100 ltr:group-hover:translate-x-1" />
              </Link>
            }
          />
        </Reveal>

        {isPending ? (
          <SectionSkeleton
            count={6}
            className="grid grid-cols-2 gap-4 lg:grid-cols-3"
            blockClassName="h-56 lg:h-64"
          />
        ) : (
          <ul className="columns-2 gap-4 lg:columns-3 lg:gap-5">
            {data?.map((part, index) => (
              <li key={part.id} className="mb-4 break-inside-avoid lg:mb-5">
                <Reveal delay={(index % 3) * 120}>
                  <PartCard part={part} index={index} />
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  )
}
