import { Search, X } from 'lucide-react'

/** Search inside the cart: same field style as the library toolbar (icon at the far end, clear button at the start). */
export function CartSearch({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="relative block flex-1">
      <span className="sr-only">بحث في السلة</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="دوّر بين قطع السلة"
        className="h-11 w-full appearance-none border border-border/10 bg-muted ps-10 pe-11 text-sm text-foreground outline-none transition placeholder:text-foreground focus:border-[#ffcc09] focus:ring-3 focus:ring-[#ffcc09]/20 [&::-webkit-search-cancel-button]:hidden"
      />
      <Search className="pointer-events-none absolute inset-y-0 end-4 my-auto size-4 text-foreground" />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="مسح البحث"
          className="absolute inset-y-0 start-2 my-auto flex size-7 items-center justify-center text-foreground transition hover:text-foreground focus-visible:ring-3 focus-visible:ring-[#ffcc09]/60 focus-visible:outline-none"
        >
          <X className="size-4" />
        </button>
      )}
    </label>
  )
}
