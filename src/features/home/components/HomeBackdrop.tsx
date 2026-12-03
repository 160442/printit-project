
import { PatternTiles } from '@/shared/components/layout/PatternTiles'

/** Fixed original Print it brand pattern behind pages. */
export function HomeBackdrop() {
  return (
    <>
      {/* Light mode: the same pattern as the shop pages */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[#f5f6fb] bg-[url('/patterns/pattern-shop.svg')] bg-cover bg-top bg-no-repeat dark:hidden"
      />

      {/* Dark mode */}
      <PatternTiles
        src="/patterns/pattern-purple.svg"
        tile={640}
        cols={5}
        rows={4}
        ratio={0.707}
        className="fixed inset-0 -z-10 hidden opacity-30 dark:block"
      />
    </>
  )
}
