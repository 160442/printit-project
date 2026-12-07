import { ContactMessageForm } from '@/features/contact/components/ContactMessageForm'
import { FaqAccordion } from '@/features/contact/components/FaqAccordion'
import { HomeBackdrop } from '@/features/home'
import { Reveal } from '@/features/home/components/Reveal'
import { Container } from '@/shared/components/layout/Container'
import { usePageText } from '@/shared/i18n/pages'

export function ContactPage() {
  const { contact } = usePageText()

  return (
    <>
      <HomeBackdrop />

      <Container className="grid items-start gap-12 py-12 sm:py-16 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-6">
          <Reveal className="space-y-3">
            <p className="text-xs font-medium text-muted-foreground sm:text-sm">{contact.eyebrow}</p>
            <h1 className="text-balance text-4xl font-extrabold leading-snug sm:text-5xl">
              {contact.title}
            </h1>
          </Reveal>

          <Reveal delay={120} className="space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">{contact.desc}</p>
            <ContactMessageForm />
          </Reveal>
        </div>

        <div className="lg:pt-36">
          <FaqAccordion />
        </div>
      </Container>
    </>
  )
}