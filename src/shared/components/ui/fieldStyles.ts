/** Shared look of text inputs, selects and textareas. */
export const fieldClassName = [
  'w-full rounded-lg border border-input bg-field px-3.5 text-sm text-field-foreground',
  'placeholder:text-field-foreground/50 transition-colors outline-none',
  'focus-visible:border-highlight focus-visible:ring-2 focus-visible:ring-ring/50',
  'aria-invalid:border-destructive aria-invalid:ring-destructive/30',
  'disabled:cursor-not-allowed disabled:opacity-50',
].join(' ')
