import { Link } from 'react-router'
import { ROUTES } from '@/shared/lib/routes'
import { Container } from '@/shared/components/layout/Container'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { useTranslation } from '@/shared/hooks/useTranslation'

export function CtaBanner() {
  const { t } = useTranslation()
  const { banner } = t.home

  return (
    <section className="py-14">
      <Container>
        <div className="surface-brand flex flex-col items-start justify-between gap-6 rounded-2xl border px-6 py-8 sm:px-10 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <h2 className="text-xl font-extrabold sm:text-2xl">{banner.title}</h2>
            <p className="text-sm text-muted-foreground">{banner.desc}</p>
          </div>
          <Link to={ROUTES.help} className={buttonVariants({ size: 'lg' })}>
            {banner.cta}
          </Link>
        </div>
      </Container>
    </section>
  )
}
