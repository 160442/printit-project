import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { dictionaries } from '@/shared/i18n/dictionaries'
import type { Language } from '@/shared/types/common.types'

interface LanguageState {
  lang: Language
  toggleLanguage: () => void
  setLanguage: (lang: Language) => void
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      lang: 'ar',
      toggleLanguage: () =>
        set((state) => ({ lang: state.lang === 'ar' ? 'en' : 'ar' })),
      setLanguage: (lang) => set({ lang }),
    }),
    { name: 'printit-lang' },
  ),
)

function applyLanguage(lang: Language) {
  const root = document.documentElement
  root.lang = lang
  root.dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.title = dictionaries[lang].meta.title
}

applyLanguage(useLanguageStore.getState().lang)
useLanguageStore.subscribe((state) => applyLanguage(state.lang))
