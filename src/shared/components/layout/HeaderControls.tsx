
import { Globe, Moon, Sun } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useLanguageStore } from '@/shared/hooks/useLanguage'
import { useThemeStore } from '@/shared/hooks/useTheme'

/**
 * Language and theme switches, shared by every page header.
 * Theme changes use the native View Transitions API.
 */

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => unknown
}

export function HeaderControls() {
  const { t } = useTranslation()
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage)
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)

  const isDark = theme === 'dark'
  const ThemeIcon = isDark ? Sun : Moon

  function handleThemeToggle(button: HTMLButtonElement) {
    const rect = button.getBoundingClientRect()

    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2

    const root = document.documentElement

    root.style.setProperty('--theme-transition-x', `${x}px`)
    root.style.setProperty('--theme-transition-y', `${y}px`)

    const doc = document as ViewTransitionDocument

    if (
      !doc.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      toggleTheme()
      return
    }

    doc.startViewTransition(() => {
      toggleTheme()
    })
  }

  return (
    <>
      {/* Language switch - unchanged */}
      <Button
        variant="outline"
        className="header-control"
        onClick={toggleLanguage}
        aria-label={t.language.switchLabel}
        title={t.language.switchLabel}
      >
        <Globe />
        {t.language.buttonText}
      </Button>

      {/* Animated theme switch */}
      <Button
        variant="outline"
        className="header-control"
        size="icon"
        onClick={(event) => handleThemeToggle(event.currentTarget)}
        aria-label={isDark ? t.theme.toLight : t.theme.toDark}
        title={isDark ? t.theme.toLight : t.theme.toDark}
      >
        <ThemeIcon />
      </Button>
    </>
  )
}
