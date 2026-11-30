import { Container } from '@/shared/components/layout/Container'
import { ServiceOptionCard } from '@/features/services/components/ServiceOptionCard'
import { SERVICE_OPTIONS } from '@/features/services/constants/service-options'

/** Entry point of the Services feature: pick a request path. */
export function ServicesPage() {
  return (
    <Container className="space-y-8 py-10 sm:space-y-10 sm:py-14">
      <header className="max-w-2xl space-y-3">
        <h1 className="text-balance text-3xl font-extrabold sm:text-4xl">
          ماذا تريد أن نصنع لك؟
        </h1>
        <p className="text-pretty text-muted-foreground">
          اختر المسار الأنسب لحالتك، وسنرشدك خطوة بخطوة حتى يصلك عرض السعر.
        </p>
      </header>

      <section aria-label="مسارات الخدمة" className="grid gap-6 md:grid-cols-2">
        {SERVICE_OPTIONS.map((option) => (
          <ServiceOptionCard key={option.type} option={option} />
        ))}
      </section>
    </Container>
  )
}
