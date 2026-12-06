import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useLanguageStore } from '@/shared/hooks/useLanguage'
import type { Language } from '@/shared/types/common.types'
import { cn } from '@/shared/lib/utils'
import { Flag } from './flags'

const LANGUAGES: Language[] = ['ar', 'en']

/** Language picker from the header design: flag + name + chevron, opens a small menu. */
export function LanguageMenu({ className }: { className?: string }) {
  const { t, lang } = useTranslation()
  const setLanguage = useLanguageStore((state) => state.setLanguage)
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const choose = (next: Language) => {
    setOpen(false)
    if (next !== lang) setLanguage(next)
  }

  return (
    <div ref={rootRef} className={cn('relative shrink-0', className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={t.language.menuLabel}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-muted px-3 text-xs font-bold text-foreground outline-none transition-colors duration-200 hover:bg-muted/70 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Flag lang={lang} className="h-4 w-6 rounded-[3px] border border-black/10" />
        <span>{t.language[lang]}</span>
        <ChevronDown
          className={cn('size-3.5 transition-transform duration-200', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          className="absolute end-0 top-full z-50 mt-2 min-w-44 rounded-xl border bg-card p-1 text-card-foreground shadow-lg"
        >
          {LANGUAGES.map((item) => (
            <button
              key={item}
              type="button"
              role="menuitemradio"
              aria-checked={item === lang}
              onClick={() => choose(item)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold outline-none transition-colors hover:bg-muted focus-visible:bg-muted"
            >
              <Flag lang={item} className="h-5 w-7 rounded-[3px] border border-black/10" />
              <span className="flex-1 text-start">{t.language[item]}</span>
              {item === lang && <Check className="size-4 text-highlight" aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
