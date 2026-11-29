import { Container } from '@/shared/components/layout/Container'
import { useTranslation } from '@/shared/hooks/useTranslation'

export function TrustBar() {
  const { t } = useTranslation()

  return (
    <section className="surface-brand border-y py-8">
      <Container>
        <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {t.home.trust.map((item) => (
            <li key={item.title} className="space-y-1">
              <h2 className="text-sm font-bold text-primary sm:text-base">{item.title}</h2>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
