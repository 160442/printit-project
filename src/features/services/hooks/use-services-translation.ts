import { useLanguageStore } from '@/shared/hooks/useLanguage'
import { servicesDictionaries } from '../i18n/services.dictionaries'

/** Active Services dictionary, following the app-wide language switch. */
export function useServicesTranslation() {
  const lang = useLanguageStore((state) => state.lang)
  return { t: servicesDictionaries[lang], lang }
}
