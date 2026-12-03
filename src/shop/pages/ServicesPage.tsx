import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { Container, CtaBand, PageHeading, Section } from '@/shop/shared/components/layout'
import { Reveal } from '@/shop/shared/components/motion/Reveal'
import { Button } from '@/shop/shared/components/ui/button'
import { materials, services } from '@/shop/shared/content/site'
import { cn } from '@/shop/shared/lib/utils'

export function ServicesPage() {
  return (
    <div>
      <Container className="pt-10 sm:pt-14">
        <PageHeading
          eyebrow="خدماتنا"
          title="من الفكرة للقطعة."
          description="نطبع قطعاً جاهزة، ونصنع قطعاً على قياسك، ونجهّز هدايا بأسماء من تحب. اختر الطريقة الأقرب لما تحتاجه."
        />
      </Container>

      <Container>
        <div className="divide-y divide-border border-y border-border">
          {services.map((service, index) => (
            <Reveal as="article" key={service.id} className="group grid items-center gap-8 py-10 md:grid-cols-2 md:gap-14 md:py-14">
              <div className={cn('overflow-hidden', index % 2 === 1 && 'md:order-2')}>
                <img
                  src={service.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[3/2] w-full bg-muted object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">{service.title}</h2>
                <p className="mt-4 text-sm leading-loose text-muted-foreground">{service.summary}</p>
                <ul className="mt-5 space-y-2.5">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                      <span aria-hidden className="mt-1.5 size-2 shrink-0 bg-[#ffcc09]" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Button className="mt-7" render={<Link to={service.to} />}>
                  {service.ctaLabel}
                  <ArrowLeft className="size-4" />
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <section className="mt-14 bg-muted">
        <Container>
          <Section
            eyebrow="الخامات"
            title="اختر الخامة المناسبة."
            description="الخامة تحدد إذا كانت القطعة تتحمّل الرطوبة أو الحرارة أو الضغط. إذا لم تكن متأكداً، نقترح لك الأنسب عند مراجعة الطلب."
          >
            <div className="grid gap-px bg-[#d5dbec] md:grid-cols-3">
              {materials.map((material, index) => (
                <Reveal key={material.name} index={index} className="bg-card p-6">
                  <p className="text-2xl font-extrabold text-foreground" dir="ltr" style={{ textAlign: 'start' }}>
                    {material.name}
                  </p>
                  <h3 className="mt-3 text-sm font-bold text-foreground">{material.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">يناسب: {material.bestFor}</p>
                  <p className="mt-2 text-sm leading-loose text-muted-foreground">{material.note}</p>
                </Reveal>
              ))}
            </div>
          </Section>
        </Container>
      </section>

      <CtaBand eyebrow="ما لقيت اللي بدك إياه؟" title="خلّينا نصنعها لك." label="اطلب قطعتك" to="/request/photos" />
    </div>
  )
}
