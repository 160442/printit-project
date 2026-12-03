import type { ReactNode } from 'react'

/** Common width, padding and RTL direction of the order screens (1440 desktop reference). */
export function OrderPageShell({ children }: { children: ReactNode }) {
  return (
    <div dir="rtl" className="mx-auto w-full max-w-[1440px] px-5 py-6 sm:px-[100px]">
      {children}
    </div>
  )
}
