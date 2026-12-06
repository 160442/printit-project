
import { Link } from 'react-router'
import { Container } from '@/shared/components/layout/Container'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { ROUTES } from '@/shared/lib/routes'
import { Reveal } from './Reveal'

/** "شي صغير، ومعناه كتير كبير.": the gift banner before the footer. */
export function CtaBanner() {
  const { t } = useTranslation()
  const { banner } = t.home

  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <Reveal>
          <div className="relative isolate flex flex-col-reverse items-center justify-between gap-6 overflow-hidden rounded-3xl border px-6 py-10 sm:px-12 md:flex-row md:py-12">

            <div aria-hidden="true" className="pattern-adaptive pointer-events-none absolute inset-0 z-0" />

            <div className="relative z-10 space-y-4 text-center md:text-start">
              <h2 className="text-3xl font-extrabold leading-snug sm:text-4xl">
                {banner.line1}
                <br />
                {banner.line2}
              </h2>

              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                {banner.desc}
              </p>

              <Link
                to={ROUTES.library}
                className={buttonVariants({ variant: 'outline' })}
              >
                {banner.cta}
              </Link>
            </div>

            <img
              src="/images/home/gift.svg"
              alt=""
              width={256}
              height={256}
              loading="lazy"
              decoding="async"
              className="gift-float relative z-10 h-52 w-auto drop-shadow-2xl sm:h-64"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
