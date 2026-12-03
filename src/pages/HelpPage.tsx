
import { Container } from '@/shared/components/layout/Container'
import { ContactForm, FaqList, TopicCards } from '@/features/help'
import { HomeBackdrop } from '@/features/home'
import { useTranslation } from '@/shared/hooks/useTranslation'

export function HelpPage() {
  const { t } = useTranslation()

  return (
    <>
      <HomeBackdrop />

      <Container className="relative z-10 space-y-10 py-10 sm:py-14">
        <h1 className="text-balance text-3xl font-extrabold sm:text-4xl">
          {t.help.title}
        </h1>

        <TopicCards />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <FaqList />
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <ContactForm />
          </div>
        </div>
      </Container>
    </>
  )
}
