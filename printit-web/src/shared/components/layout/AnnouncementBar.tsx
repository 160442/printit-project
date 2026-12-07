import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from '@/shared/hooks/useTranslation'

/** How many times the message repeats inside one half of the marquee (wide screens need several). */
const REPEATS = 6

/**
 * The thin purple strip above the header ("كل قطعة إلها فرصة تانية…").
 * Pure CSS marquee: no JS timers, pauses on hover, and falls back to a static
 * centered message when the visitor prefers reduced motion (styles in globals.css).
 */
export function AnnouncementBar() {
  const { t, lang } = useTranslation()
  const { announcement } = t
  const textDir = lang === 'ar' ? 'rtl' : 'ltr'

  const group = (clone: boolean) => (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={clone || undefined}
      data-clone={clone || undefined}
    >
      {Array.from({ length: REPEATS }, (_, index) => (
        <div key={index} className="flex shrink-0 items-center gap-3 px-8 whitespace-nowrap">
          <span dir={textDir}>{announcement.text}</span>
          <span dir="ltr" className="inline-flex items-center gap-1.5 font-semibold text-primary">
            {announcement.slogan}
            <span className="grid size-4 place-items-center rounded-[4px] border border-primary/70">
              <ArrowUpRight className="size-3" strokeWidth={2.5} />
            </span>
          </span>
        </div>
      ))}
    </div>
  )

  return (
    <div
      role="region"
      aria-label={announcement.text}
      className="announcement-bar relative z-40 h-8 overflow-hidden bg-[#3b1d55] text-xs font-medium text-white"
      // ltr on the bar itself (not only the track): in an RTL page a box wider than its parent
      // would otherwise overflow to the left and the loop would show empty gaps.
      style={{ direction: 'ltr' }}
    >
      <div className="announcement-track absolute inset-y-0 left-0 flex w-max items-center">
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}
