
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { Container } from '@/shared/components/layout/Container'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { cn } from '@/shared/lib/utils'
import { SERVICES_ROUTES } from '@/features/services/routes'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useSteps } from '../hooks/useHomeData'
import { useNearViewport } from '../hooks/useNearViewport'
import { HomeIcon } from './HomeIcon'
import { Reveal } from './Reveal'
import { SectionSkeleton } from './SectionSkeleton'
import { PatternTiles } from '@/shared/components/layout/PatternTiles'

/** "بسيطة أكثر مما بتتخيّل": the purple band with the four steps. */
export function StepsSection() {
  const { t } = useTranslation()
  const { steps } = t.home
  const { ref, isNear } = useNearViewport<HTMLElement>()
  const { data, isPending } = useSteps(isNear)

  return (
    <section ref={ref} id="how-it-works">
      <Reveal className="surface-brand relative isolate overflow-hidden rounded-t-[2.5rem] py-14 shadow-[0_-28px_50px_-28px_rgba(36,17,58,0.5)] sm:py-20">

        {/* Original purple brand pattern */}
        <PatternTiles
          src="/patterns/pattern-purple.svg"
          tile={560}
          cols={5}
          rows={3}
          ratio={0.707}
          className="absolute inset-0 z-0 opacity-40"
        />

        <Container className="relative z-10 space-y-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-medium text-primary sm:text-sm">{steps.eyebrow}</p>
              <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-4xl">
                {steps.title}
              </h2>
            </div>

            <Link
              to={SERVICES_ROUTES.newOrder}
              className={cn(buttonVariants({ size: 'lg' }), 'group shrink-0')}
            >
              {steps.cta}
              <ArrowLeft className="transition-transform ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
            </Link>
          </div>

          {isPending ? (
            <SectionSkeleton
              count={4}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              blockClassName="h-40 bg-white/10"
            />
          ) : (
            <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {data?.map((step, index) => (
                <li key={step.id}>
                  <Reveal delay={index * 110} className="h-full">
                    <div className="group flex h-full flex-col gap-3 border-t border-white/25 pt-6">
                      <div className="flex items-center justify-between">
                        <span
                          dir="ltr"
                          className="text-3xl font-extrabold tabular-nums text-primary"
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        <span className="inline-flex size-11 items-center justify-center rounded-xl bg-white/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 motion-reduce:transition-none">
                          <HomeIcon name={step.icon} className="size-5" />
                        </span>
                      </div>

                      <h3 className="mt-2 text-lg font-bold">
                        {step.title}
                      </h3>

                      <p className="text-xs leading-relaxed text-white/75 sm:text-sm">
                        {step.desc}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          )}
        </Container>
      </Reveal>
    </section>
  )
}
