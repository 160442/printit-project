import { useRef, type KeyboardEvent } from 'react'
import { cn } from '@/shared/lib/utils'
import { fieldClassName } from '@/shared/components/ui/fieldStyles'

interface OtpInputProps {
  /** One entry per box; an empty string means the box is empty. */
  value: string[]
  onChange: (value: string[]) => void
  /** Accessible name prefix, e.g. "Digit" -> "Digit 1". */
  label: string
}

/** Row of single-digit boxes with auto-advance, backspace and paste support. */
export function OtpInput({ value, onChange, label }: OtpInputProps) {
  const inputs = useRef<Array<HTMLInputElement | null>>([])
  const length = value.length

  const focusBox = (index: number) => {
    inputs.current[Math.min(Math.max(index, 0), length - 1)]?.focus()
  }

  /** Writes the digits found in `raw` into the boxes, starting at `start`. */
  const fillFrom = (start: number, raw: string) => {
    const digits = raw.replace(/\D/g, '')
    if (!digits) return

    const next = [...value]
    for (let i = 0; i < digits.length && start + i < length; i++) {
      next[start + i] = digits[i]
    }
    onChange(next)
    focusBox(start + digits.length)
  }

  const clearBox = (index: number) => {
    const next = [...value]
    next[index] = ''
    onChange(next)
  }

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !value[index] && index > 0) {
      event.preventDefault()
      clearBox(index - 1)
      focusBox(index - 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      focusBox(index - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      focusBox(index + 1)
    }
  }

  return (
    // Digits always read left-to-right, whatever the page direction.
    <div
      dir="ltr"
      className="grid gap-2 sm:gap-3"
      style={{ gridTemplateColumns: `repeat(${length}, minmax(0, 1fr))` }}
    >
      {value.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            inputs.current[index] = element
          }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          maxLength={length}
          value={digit}
          autoFocus={index === 0}
          aria-label={`${label} ${index + 1}`}
          onFocus={(event) => event.target.select()}
          onChange={(event) =>
            event.target.value === ''
              ? clearBox(index)
              : fillFrom(index, event.target.value)
          }
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => {
            event.preventDefault()
            fillFrom(0, event.clipboardData.getData('text'))
          }}
          className={cn(fieldClassName, 'h-12 px-0 text-center text-xl font-bold tabular-nums sm:h-14')}
        />
      ))}
    </div>
  )
}
