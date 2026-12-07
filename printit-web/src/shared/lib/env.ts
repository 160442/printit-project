export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? '/api/v1',
  /** Mock mode is opt-in: set VITE_USE_MOCK_API=true. Anything else talks to the real backend. */
  useMockApi: import.meta.env.VITE_USE_MOCK_API === 'true',
}
