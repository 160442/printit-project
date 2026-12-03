
import { PatternTiles } from '@/shared/components/layout/PatternTiles'

/** Fixed original Print it brand pattern behind pages. */
export function HomeBackdrop() {
  return (
    <>
      {/* Light mode */}
      <PatternTiles
        src="/patterns/pattern-light.svg"
        tile={640}
        cols={5}
        rows={4}
        ratio={0.707}
        className="fixed inset-0 -z-10 opacity-35 dark:hidden"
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
