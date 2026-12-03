export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? '/api/v1',
  useMockApi: import.meta.env.VITE_USE_MOCK_API !== 'false',
}
