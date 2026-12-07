import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { Container } from '@/shared/components/layout/Container'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { ROUTES } from '@/shared/lib/routes'
import { cn } from '@/shared/lib/utils'
import { useSolutions } from '../hooks/useHomeData'
import { useNearViewport } from '../hooks/useNearViewport'
import type { SolutionItem, SolutionTone } from '../types/home.types'
import { HomeIcon } from './HomeIcon'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { SectionSkeleton } from './SectionSkeleton'

// Wide / narrow cards alternate (7 + 5, then 5 + 7), as in the design.
const COLUMN_SPAN = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7']

const TONE_CLASS: Record<SolutionTone, string> = {
  light: 'bg-card text-card-foreground',
  plum: 'bg-linear-to-br from-[#4a2570] via-[#3b1d55] to-[#2a1340] text-white',
  night: 'bg-linear-to-br from-[#1b1230] via-[#2a1744] to-[#12091f] text-white',
}

function SolutionCard({ item, index }: { item: SolutionItem; index: number }) {
  const isDark = item.tone !== 'light'

  return (
    <Reveal delay={(index % 2) * 120} className={cn('h-full', COLUMN_SPAN[index % 4])}>
      <Link
        to={ROUTES.contact}
        className={cn(
          'group relative flex h-full min-h-60 items-stretch justify-between gap-4 overflow-hidden rounded-3xl border p-6 shadow-xs transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none',
          TONE_CLASS[item.tone],
          isDark && 'border-white/10',
        )}
      >
        {/* soft light behind the render */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -start-10 top-4 size-56 rounded-full blur-3xl',
            isDark ? 'bg-primary/20' : 'bg-primary/25',
          )}
        />

        <div className="relative z-10 flex min-w-0 flex-1 flex-col items-start gap-3">
          <span className="rounded-full bg-primary px-3 py-1 text-[0.7rem] font-bold text-primary-foreground">
            {item.tag}
          </span>
          <h3 className={cn('text-xl font-extrabold leading-snug', isDark && 'text-primary')}>
            {item.title}
          </h3>
          <p
            className={cn(
              'text-sm leading-relaxed',
              isDark ? 'text-white/75' : 'text-muted-foreground',
            )}
          >
            {item.desc}
          </p>

          <div className="mt-auto flex w-full items-center justify-between gap-3 pt-3">
            <span className="flex items-center gap-2 text-sm font-bold">
              <span
                className={cn(
                  'inline-flex size-8 items-center justify-center rounded-lg',
                  isDark ? 'bg-white/10 text-primary' : 'bg-muted text-highlight',
                )}
              >
                <HomeIcon name={item.icon} className="size-4" />
              </span>
              {item.footer}
            </span>
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1">
              <ArrowLeft className="size-4 ltr:-scale-x-100" aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="relative z-10 hidden w-2/5 shrink-0 items-center justify-center sm:flex">
          <img
            src={item.image}
            alt=""
            width={240}
            height={192}
            loading="lazy"
            decoding="async"
            className="max-h-48 w-full object-contain drop-shadow-xl transition duration-500 ease-out group-hover:scale-105 group-hover:rotate-3 motion-reduce:transition-none"
          />
        </div>
      </Link>
    </Reveal>
  )
}

/** "حلول ذكية لكل قطعة مفقودة أو فكرة جريئة": 2 × 2 staggered bento. */
export function SolutionsSection() {
  const { t } = useTranslation()
  const { solutions } = t.home
  const { ref, isNear } = useNearViewport<HTMLElement>()
  const { data, isPending } = useSolutions(isNear)

  return (
    <section ref={ref} id="solutions" className="pt-12 pb-16 sm:pt-16 sm:pb-24">
      <Container className="space-y-8">
        <Reveal>
          <SectionHeading title={solutions.title} subtitle={solutions.subtitle} />
        </Reveal>

        {isPending ? (
          <SectionSkeleton
            count={4}
            className="grid gap-5 md:grid-cols-12"
            blockClassName="h-60 md:col-span-6"
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-12">
            {data?.map((item, index) => (
              <SolutionCard key={item.id} item={item} index={index} />
            ))}
          </div>
        )}
      </Container>
    </section>
  )
}