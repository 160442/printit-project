import { useEffect } from 'react'
import { ar } from '@/shared/i18n/ar'
import { en } from '@/shared/i18n/en'
import type { Language } from '@/shared/types/common.types'
import dictionary from './en.json'

const ATTRIBUTES = ['placeholder', 'aria-label', 'title', 'alt']
const ARABIC = /[؀-ۿ]/

const exact = new Map<string, string>(Object.entries(dictionary))
const patterns = [...exact]
  .filter(([key]) => key.includes('{0}'))
  .map(([key, value]) => ({
    regex: new RegExp(`^${key.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\d\}/g, '(.+?)')}$`),
    value,
  }))

// Home page parts can be added to the cart in either language.
const homeToEnglish = new Map<string, string>()
const homeToArabic = new Map<string, string>()
ar.home.parts.items.forEach((item) => {
  const other = en.home.parts.items.find((candidate) => candidate.id === item.id)
  if (!other) return
  homeToEnglish.set(item.title, other.title)
  homeToArabic.set(other.title, item.title)
})

function toEnglish(text: string): string {
  const key = text.replace(/\s+/g, ' ').trim()
  if (!key) return text
  const found = exact.get(key) ?? homeToEnglish.get(key)
  if (found !== undefined) return text.replace(text.trim(), () => found)
  for (const { regex, value } of patterns) {
    const match = key.match(regex)
    if (match) return value.replace(/\{(\d)\}/g, (_, i: string) => toEnglish(match[Number(i) + 1]))
  }
  if (key.includes(' · ')) return key.split(' · ').map(toEnglish).join(' · ')
  return text
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/ل\.س/g, 'SYP')
}

/** Shows the shop pages in the language chosen in the header. */
export function useShopTranslation(lang: Language) {
  useEffect(() => {
    const translate = (text: string) => {
      if (lang === 'ar') return homeToArabic.get(text.trim()) ?? text
      return ARABIC.test(text) ? toEnglish(text) : text
    }

    const apply = () => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const value = node.nodeValue ?? ''
        const next = translate(value)
        if (next !== value) node.nodeValue = next
      }
      document.body.querySelectorAll('*').forEach((element) => {
        ATTRIBUTES.forEach((name) => {
          const value = element.getAttribute(name)
          if (!value) return
          const next = translate(value)
          if (next !== value) element.setAttribute(name, next)
        })
      })
    }

    apply()
    let frame = 0
    const observer = new MutationObserver(() => {
      frame ||= requestAnimationFrame(() => {
        frame = 0
        apply()
      })
    })
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRIBUTES,
    })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [lang])
}
