import axios from 'axios'
import { env } from '@/shared/lib/env'
import { getApiErrorCode } from '@/shared/lib/apiError'

/**
 * HTTP client for the Print It API.
 * - Auth is a server session (HttpOnly cookie), so every request sends credentials.
 * - Unsafe methods (POST/PUT/PATCH/DELETE) need the session-bound X-CSRF-Token.
 */
const clientConfig = {
  baseURL: env.apiUrl,
  // Render's free tier can take a while to wake up, and photo uploads are large.
  timeout: 30_000,
  withCredentials: true,
}

export const apiClient = axios.create(clientConfig)

// Separate client for the token request, so it never triggers the interceptors.
const csrfClient = axios.create(clientConfig)

let csrfToken: string | null = null
let pendingCsrfRequest: Promise<string> | null = null

async function fetchCsrfToken(): Promise<string> {
  const { data } = await csrfClient.get<{ csrfToken: string }>('/auth/csrf-token')
  csrfToken = data.csrfToken
  return data.csrfToken
}

async function getCsrfToken(): Promise<string> {
  if (csrfToken) return csrfToken
  pendingCsrfRequest ??= fetchCsrfToken().finally(() => {
    pendingCsrfRequest = null
  })
  return pendingCsrfRequest
}

/** Call after login / logout: the token is bound to the session, which changed. */
export function resetCsrfToken() {
  csrfToken = null
}

let onUnauthorized: () => void = () => {}

/** Lets the auth feature react to 401 without the shared layer importing it. */
export function setUnauthorizedHandler(handler: () => void) {
  onUnauthorized = handler
}

const SAFE_METHODS = ['get', 'head', 'options']
const retriedRequests = new WeakSet<object>()

apiClient.interceptors.request.use(async (request) => {
  const method = (request.method ?? 'get').toLowerCase()
  if (!SAFE_METHODS.includes(method)) {
    request.headers['X-CSRF-Token'] = await getCsrfToken()
  }
  return request
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (!axios.isAxiosError(error)) return Promise.reject(error)

    const { config, response } = error

    // Token expired or session changed: fetch a new one and retry once.
    if (
      config &&
      response?.status === 403 &&
      getApiErrorCode(error) === 'CSRF_TOKEN_INVALID' &&
      !retriedRequests.has(config)
    ) {
      retriedRequests.add(config)
      resetCsrfToken()
      return apiClient(config)
    }

    if (response?.status === 401) onUnauthorized()
    return Promise.reject(error)
  },
)
