import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { Container } from '@/shared/components/layout/Container'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { ROUTES } from '@/shared/lib/routes'
import { cn } from '@/shared/lib/utils'
import { useServices } from '../hooks/useHomeData'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { SectionSkeleton } from './SectionSkeleton'

/** "شو منقدم": three short cards with a 3D render each. */
export function ServicesSection() {
  const { t } = useTranslation()
  const { services } = t.home
  const { data, isPending } = useServices()

  return (
    <article className="group flex h-full flex-col rounded-2xl border bg-background p-5 shadow-xs transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg motion-reduce:transition-none">
      <Container className="space-y-8">
        <Reveal>
          <SectionHeading
            title={services.title}
            action={
              <Link
                to={ROUTES.solutions}
                className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'group')}
              >
                {services.all}
                <ArrowLeft className="transition-transform rtl:group-hover:-translate-x-1 ltr:-scale-x-100 ltr:group-hover:translate-x-1" />
              </Link>
            }
          />
        </Reveal>

        {isPending ? (
          <SectionSkeleton count={3} className="grid gap-5 md:grid-cols-3" blockClassName="h-72" />
        ) : (
          <ul className="grid gap-5 md:grid-cols-3">
            {data?.map((service, index) => (
              <li key={service.id}>
                <Reveal delay={index * 110} className="h-full">
                  <article className="group flex h-full flex-col rounded-2xl border bg-card p-5 shadow-xs transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg motion-reduce:transition-none">
                    <div className="flex h-44 items-center justify-center">
                      <img
                        src={service.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-auto object-contain transition duration-500 ease-out group-hover:scale-105 group-hover:-rotate-3 motion-reduce:transition-none"
                      />
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold">{service.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {service.desc}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </article>
  )
}
