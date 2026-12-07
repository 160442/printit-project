import axios from 'axios'

interface ApiErrorBody {
  error?: { code?: string }
}

/** HTTP status of a failed request, or undefined for network errors. */
export function getApiErrorStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined
}

/** Backend error code, e.g. EMAIL_NOT_VERIFIED or CSRF_TOKEN_INVALID. */
export function getApiErrorCode(error: unknown): string | undefined {
  if (!axios.isAxiosError<ApiErrorBody>(error)) return undefined
  return error.response?.data?.error?.code
}

interface ErrorMessages {
  /** Message for a specific HTTP status (e.g. 401, 409). */
  byStatus?: Partial<Record<number, string>>
  tooManyRequests: string
  fallback: string
}

/** Picks a translated message for a failed request. */
export function resolveApiError(error: unknown, messages: ErrorMessages): string {
  const status = getApiErrorStatus(error)
  if (status === 429) return messages.tooManyRequests
  if (status !== undefined && messages.byStatus?.[status]) {
    return messages.byStatus[status]
  }
  return messages.fallback
}
