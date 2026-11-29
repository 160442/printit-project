import { useTranslation } from '@/shared/hooks/useTranslation'

export function FaqList() {
  const { t } = useTranslation()

  return (
    <section aria-labelledby="faq-title">
      <h2 id="faq-title" className="mb-5 text-xl font-extrabold sm:text-2xl">
        {t.help.faqTitle}
      </h2>

      <ul className="space-y-3">
        {t.help.faq.map((item) => (
          <li key={item.question} className="rounded-2xl border bg-card p-5">
            <h3 className="text-sm font-bold sm:text-base">{item.question}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.answer}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
