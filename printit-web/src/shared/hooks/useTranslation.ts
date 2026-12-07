import { dictionaries } from '@/shared/i18n/dictionaries'
import { useLanguageStore } from '@/shared/hooks/useLanguage'

/** Returns the active dictionary (`t`) and language. */
export function useTranslation() {
  const lang = useLanguageStore((state) => state.lang)
  return { t: dictionaries[lang], lang }
}
