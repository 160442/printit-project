import axios from 'axios'
import { mockAdapter } from './mockAdapter'

/**
 * Real backend: set VITE_API_URL (e.g. https://api.printit.sy/api/v1) in `.env`.
 * Without it the app talks to the in-memory mock adapter, so every screen works today.
 */
const API_URL = import.meta.env.VITE_SHOP_API_URL as string | undefined

export const isMockApi = !API_URL

export const apiClient = axios.create({
  baseURL: API_URL ?? '/api',
  headers: { 'Content-Type': 'application/json' },
})

if (isMockApi) apiClient.defaults.adapter = mockAdapter

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('printit.token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    // Prefer the server's own message ({ message }) when the real API answers with one.
    const serverMessage = axios.isAxiosError<{ message?: string }>(error)
      ? error.response?.data?.message
      : undefined
    const message =
      serverMessage ?? (error instanceof Error ? error.message : 'حدث خطأ غير متوقع، حاول مرة أخرى')
    return Promise.reject(new Error(message))
  },
)
