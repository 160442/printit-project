import { PatternTiles } from '@/shared/components/layout/PatternTiles'

export function HomeBackdrop() {
  return (
    <>
      <PatternTiles
        src="/patterns/pattern-light.svg"
        tile={640}
        cols={5}
        rows={4}
        className="fixed inset-0 -z-10 opacity-50 dark:hidden"
      />
      <PatternTiles
        src="/patterns/pattern-purple.svg"
        tile={640}
        cols={5}
        rows={4}
        className="fixed inset-0 -z-10 hidden opacity-30 dark:block"
      />
    </>
  )
}