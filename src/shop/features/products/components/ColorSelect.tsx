import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

export function ColorSelect({
  value,
  options,
  onChange,
  label = 'اللون',
}: {
  value: string
  options: string[]
  onChange: (value: string) => void
  label?: string
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-full items-center justify-between rounded-[8px] border border-border bg-card px-4 text-sm text-muted-foreground outline-none transition focus-visible:ring-3 focus-visible:ring-[#ffcc09]/40"
      >
        <span className="flex items-center gap-2">
          <Check className="size-3.5" />
          {value}
        </span>
        <ChevronDown className={`size-4 text-foreground transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute inset-x-0 top-full z-20 mt-1 rounded-[8px] border border-border bg-card p-1 shadow-md"
        >
          {options.map((option) => (
            <li key={option} role="option" aria-selected={option === value}>
              <button
                type="button"
                onClick={() => {
                  onChange(option)
                  setOpen(false)
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <Check className={`size-3.5 ${option === value ? 'opacity-100' : 'opacity-0'}`} />
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
