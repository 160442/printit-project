import { useTranslation } from '@/shared/hooks/useTranslation'

/** The four areas we can help with, shown as numbered cards. */
export function TopicCards() {
  const { t } = useTranslation()

  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {t.help.topics.map((topic, index) => (
        <li
          key={topic.title}
          className="flex min-h-28 flex-col justify-between rounded-2xl border bg-card p-4 sm:p-5"
        >
          <span className="text-sm font-bold tabular-nums text-highlight" dir="ltr">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h2 className="text-sm font-bold sm:text-base">{topic.title}</h2>
        </li>
      ))}
    </ul>
  )
}
