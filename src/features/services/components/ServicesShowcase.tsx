import { Link } from 'react-router'
import { ArrowLeftIcon } from '@/shared/components/icons/arrow-left-icon'
import {
  SERVICE_SHOWCASE_ITEMS,
  SERVICES_SHOWCASE_COPY as COPY,
} from '@/features/services/constants/service-showcase'
import { ROUTES } from '@/shared/lib/routes'
import { ServiceShowcaseSection } from '@/features/services/components/ServiceShowcaseSection'

/** Services showcase (Figma "Frame 72"): heading + six alternating rows + closing CTA. */
export function ServicesShowcase() {
  return (
    <div>
      <div className="mx-auto w-full max-w-[1440px] px-5 py-6 md:px-10 lg:px-16 xl:px-[100px]">
        <h1 className="py-[10px] text-4xl leading-[1.45] font-bold whitespace-pre-line text-foreground sm:text-[47px]">
          {COPY.heading}
        </h1>

        <div className="mt-6 border-t border-border">
          {SERVICE_SHOWCASE_ITEMS.map((item, index) => (
            <ServiceShowcaseSection
              key={item.id}
              item={item}
              imageFirst={index % 2 === 0}
              featured={index === 0}
            />
          ))}
        </div>
      </div>

      <section className="mt-6 bg-primary">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 py-12 md:px-10 lg:px-16 xl:px-[100px] md:flex-row md:items-end md:justify-between">
          <div className="text-start">
            <p className="text-sm text-brand">{COPY.closing.kicker}</p>
            <h2 className="mt-2 text-4xl leading-[1.45] font-bold text-brand sm:text-[47px]">
              {COPY.closing.heading}
            </h2>
          </div>
          <Link
            to={ROUTES.customRequest}
            className="inline-flex h-10 w-fit min-w-40 items-center justify-center gap-2 rounded-sm bg-brand px-6 text-[13px] font-medium text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            {COPY.closing.cta}
            <ArrowLeftIcon className="size-4 rtl:rotate-0 ltr:rotate-180" />
          </Link>
        </div>
      </section>
    </div>
  )
}
