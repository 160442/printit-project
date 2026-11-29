import { Container } from '@/shared/components/layout/Container'
import { useTranslation } from '@/shared/hooks/useTranslation'

export function StepsSection() {
  const { t } = useTranslation()
  const { steps } = t.home

  return (
    <section id="how-it-works" className="bg-card py-16 sm:py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-xl text-center">
          <h2 className="text-2xl font-extrabold sm:text-3xl">{steps.title}</h2>
          <p className="mt-2.5 text-sm text-muted-foreground">{steps.subtitle}</p>
        </div>

        <ol className="grid gap-6 md:grid-cols-3">
          {steps.items.map((step, index) => (
            <li key={step.title} className="space-y-3 rounded-2xl border bg-background p-6">
              <span dir="ltr" className="inline-block text-sm font-bold tabular-nums text-highlight">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-lg font-bold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
