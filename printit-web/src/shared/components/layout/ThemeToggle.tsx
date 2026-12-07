import { Moon, Sun } from 'lucide-react'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useThemeStore } from '@/shared/hooks/useTheme'
import { cn } from '@/shared/lib/utils'

/**
 * Light / dark switch, as in the header design: a soft box with a purple track,
 * a yellow knob and a sun (or moon) icon. Theme changes use the native View
 * Transitions API (circular reveal, see globals.css).
 */

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => unknown
}

export function ThemeToggle({ className }: { className?: string }) {
  const { t } = useTranslation()
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)

  const isDark = theme === 'dark'
  const Icon = isDark ? Moon : Sun
  const label = isDark ? t.theme.toLight : t.theme.toDark

  function handleToggle(button: HTMLButtonElement) {
    const doc = document as ViewTransitionDocument

    if (
      !doc.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      toggleTheme()
      return
    }

    const rect = button.getBoundingClientRect()
    const root = document.documentElement
    root.style.setProperty('--theme-transition-x', `${rect.left + rect.width / 2}px`)
    root.style.setProperty('--theme-transition-y', `${rect.top + rect.height / 2}px`)
    doc.startViewTransition(() => toggleTheme())
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={label}
      onClick={(event) => handleToggle(event.currentTarget)}
      className={cn(
        'inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-muted px-3 outline-none',
        'transition-colors duration-200 hover:bg-muted/70 focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
    >
      <Icon className="size-3.5 text-foreground" aria-hidden="true" />

      {/* Track: physical left/right on purpose, so it looks the same in RTL and LTR */}
      <span
        dir="ltr"
        aria-hidden="true"
        className="relative block h-5 w-9 rounded-full bg-[#3b1d55] dark:bg-[#5a3180]"
      >
        <span
          className={cn(
            'absolute top-[3px] left-[3px] block size-3.5 rounded-full bg-primary shadow-sm transition-transform duration-300 motion-reduce:transition-none',
            isDark ? 'translate-x-0' : 'translate-x-4',
          )}
        />
      </span>
    </button>
  )
}
