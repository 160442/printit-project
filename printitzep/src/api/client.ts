import axios from 'axios'
import { env } from '@/shared/lib/env'

interface ApiClientConfig {
  getToken: () => string | null
  onUnauthorized: () => void
}

let config: ApiClientConfig = {
  getToken: () => null,
  onUnauthorized: () => {},
}

/**
 * Lets a feature (auth) plug its session into the shared client without the
 * shared layer importing from features.
 */
export function configureApiClient(next: ApiClientConfig) {
  config = next
}

export const apiClient = axios.create({
  baseURL: env.apiUrl,
  timeout: 10_000,
})

apiClient.interceptors.request.use((request) => {
  const token = config.getToken()
  if (token) {
    request.headers.Authorization = `Bearer ${token}`
  }
  return request
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      config.onUnauthorized()
    }
    return Promise.reject(error)
  },
)
