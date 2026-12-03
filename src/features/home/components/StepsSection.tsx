
import { Container } from '@/shared/components/layout/Container'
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
          <h2 className="text-balance text-3xl font-extrabold leading-tight sm:text-4xl">
            {steps.title}
          </h2>

          {isPending ? (
            <SectionSkeleton
              count={4}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              blockClassName="h-40 bg-white/10"
            />
          ) : (
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {data?.map((step, index) => (
                <li key={step.id}>
                  <Reveal delay={index * 110} className="h-full">
                    <div className="group flex h-full flex-col gap-3 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-[2px] transition duration-300 hover:-translate-y-1.5 hover:border-primary/60 hover:bg-white/10 motion-reduce:transition-none">
                      <div className="flex items-center justify-between">
                        <span
                          dir="ltr"
                          className="text-2xl font-extrabold tabular-nums text-primary"
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        <span className="inline-flex size-9 items-center justify-center rounded-lg bg-white/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                          <HomeIcon name={step.icon} className="size-4.5" />
                        </span>
                      </div>

                      <h3 className="text-base font-bold">
                        {step.title}
                      </h3>

                      <p className="text-xs leading-relaxed text-white/70">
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
