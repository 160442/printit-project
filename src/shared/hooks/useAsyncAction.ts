import { useState } from 'react'

/**
 * Runs an async action while tracking `isLoading` and a user-facing `error`.
 * `run` resolves to undefined when the action fails.
 */
export function useAsyncAction(resolveError: (error: unknown) => string) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function run<T>(action: () => Promise<T>): Promise<T | undefined> {
    setError(null)
    setIsLoading(true)
    try {
      return await action()
    } catch (err) {
      setError(resolveError(err))
      return undefined
    } finally {
      setIsLoading(false)
    }
  }

  return { isLoading, error, run, clearError: () => setError(null) }
}
