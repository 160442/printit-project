import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { Container } from '@/shared/components/layout/Container'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { ROUTES } from '@/shared/lib/routes'
import { cn } from '@/shared/lib/utils'
import { useServices } from '../hooks/useHomeData'
import { useNearViewport } from '../hooks/useNearViewport'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { SectionSkeleton } from './SectionSkeleton'

/** "شو بدّك نطبع اليوم؟": three service cards. */
export function ServicesSection() {
  const { t } = useTranslation()
  const { services } = t.home
  const { ref, isNear } = useNearViewport<HTMLElement>()
  const { data, isPending } = useServices(isNear)

  return (
    <section ref={ref} className="relative bg-background py-12 sm:py-16">
      <Container className="space-y-8 sm:space-y-10">
        <Reveal>
          <SectionHeading
            title={services.title}
            action={
              <Link
                to={ROUTES.solutions}
                className={cn(
                  'group inline-flex items-center gap-2 border-b border-foreground/40 pb-1.5 text-xs font-bold transition-colors hover:border-foreground sm:min-w-44',
                )}
              >
                {services.all}
                <ArrowLeft className="transition-transform rtl:group-hover:-translate-x-1 ltr:-scale-x-100 ltr:group-hover:translate-x-1" />
              </Link>
            }
          />
        </Reveal>

        {isPending ? (
          <SectionSkeleton
            count={3}
            className="grid gap-4 md:grid-cols-3"
            blockClassName="h-64"
          />
        ) : (
          <ul className="grid gap-4 md:grid-cols-3">
            {data?.map((service, index) => (
              <li key={service.id}>
                <Reveal delay={index * 110} className="h-full">
                  <article className="group flex h-full flex-col rounded-3xl bg-muted/60 p-6 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none sm:p-7">
                    <div className="flex h-36 items-center justify-center sm:h-44">
                      <img
                        src={service.image}
                        alt=""
                        width={176}
                        height={176}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-auto max-w-full object-contain transition duration-500 ease-out group-hover:scale-105 group-hover:-rotate-3 motion-reduce:transition-none"
                      />
                    </div>

                    <h3 className="mt-6 text-lg font-extrabold">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {service.desc}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  )
}