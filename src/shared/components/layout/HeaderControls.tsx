import { Globe, Moon, Sun } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useLanguageStore } from '@/shared/hooks/useLanguage'
import { useThemeStore } from '@/shared/hooks/useTheme'

/** Language and theme switches, shared by every page header. */
export function HeaderControls() {
  const { t } = useTranslation()
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage)
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)

  const isDark = theme === 'dark'
  const ThemeIcon = isDark ? Sun : Moon

  return (
    <>
      <Button
        variant="outline"
        onClick={toggleLanguage}
        aria-label={t.language.switchLabel}
        title={t.language.switchLabel}
      >
        <Globe />
        {t.language.buttonText}
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={toggleTheme}
        aria-label={isDark ? t.theme.toLight : t.theme.toDark}
        title={isDark ? t.theme.toLight : t.theme.toDark}
      >
        <ThemeIcon />
      </Button>
    </>
  )
}
