import axios from 'axios'
import { env } from '@/shared/lib/env'
import { apiClient as sessionClient } from '@/shared/lib/axios'
import { mockAdapter } from './mockAdapter'

/**
 * The shop uses the SAME HTTP client as the rest of the app (HttpOnly session cookie +
 * X-CSRF-Token, base URL VITE_API_URL). The in-memory mock is used only when
 * VITE_USE_MOCK_API=true.
 */
export const isMockApi = env.useMockApi

const mockClient = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})
mockClient.defaults.adapter = mockAdapter

mockClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const serverMessage = axios.isAxiosError<{ message?: string }>(error)
      ? error.response?.data?.message
      : undefined
    const message =
      serverMessage ?? (error instanceof Error ? error.message : 'حدث خطأ غير متوقع، حاول مرة أخرى')
    return Promise.reject(new Error(message))
  },
)

export const apiClient = isMockApi ? mockClient : sessionClient
