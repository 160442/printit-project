import axios from 'axios'

export interface ApiFieldError {
  field: string
  code: string
  message: string
}

/** Backend error envelope: `{ error: { code, message, details: { fields } } }`. */
interface ErrorEnvelope {
  error?: {
    code?: string
    message?: string
    details?: { fields?: ApiFieldError[] }
  }
}

const MESSAGES_BY_CODE: Record<string, string> = {
  CSRF_TOKEN_INVALID: 'انتهت صلاحية الجلسة. أعد تحميل الصفحة وحاول مجدداً.',
  VALIDATION_ERROR: 'في بيانات غير صحيحة. راجع الحقول وحاول مجدداً.',
  RATE_LIMIT_EXCEEDED: 'محاولات كتيرة. استنى شوي وحاول مجدداً.',
  OUT_OF_STOCK: 'القطعة غير متوفرة حالياً.',
  SHIPPING_PRICE_CHANGED: 'تغيّر رسم التوصيل. راجع الملخص وأكّد الطلب مرة تانية.',
  MOCK_PAYMENTS_DISABLED: 'الدفع غير متاح حالياً بهالبيئة.',
  INVALID_STATE: 'حالة الطلب ما بتسمح بهالعملية.',
  DECISION_CONFLICT: 'تم اتخاذ قرار على هالعرض من قبل.',
  PAYMENT_CONFLICT: 'في عملية دفع جارية لهالطلب. استنى شوي وحاول مجدداً.',
  IDEMPOTENCY_KEY_REUSED: 'تعذّرت إعادة محاولة الدفع. أعد تحميل الصفحة.',
  INSUFFICIENT_STOCK: 'الكمية المطلوبة أكبر من المتوفر. عدّل الكمية في السلة.',
  VARIANT_NOT_ORDERABLE: 'إحدى القطع في سلتك لم تعد متاحة. احذفها من السلة وحاول مجدداً.',
  UNAUTHORIZED: 'لازم تسجّل دخولك أولاً.',
  FORBIDDEN: 'ما عندك صلاحية لهالعملية.',
}

const MESSAGES_BY_STATUS: Record<number, string> = {
  401: 'لازم تسجّل دخولك أولاً.',
  403: 'ما عندك صلاحية لهالعملية.',
  404: 'ما لقينا المطلوب.',
  405: 'هالعملية غير متاحة حالياً.',
  409: 'ما فينا نكمّل: حالة الطلب تغيّرت أو انتهت صلاحية العرض.',
  429: 'محاولات كتيرة. استنى شوي وحاول مجدداً.',
}

/** The only error type the rest of the app sees. */
export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly fields: ApiFieldError[]

  constructor(init: { status: number; code: string; message: string; fields?: ApiFieldError[] }) {
    super(init.message)
    this.name = 'ApiError'
    this.status = init.status
    this.code = init.code
    this.fields = init.fields ?? []
  }

  get isUnauthorized() {
    return this.status === 401
  }

  /** Arabic, user-facing text (never the raw server message). */
  get userMessage(): string {
    if (this.code === 'NETWORK_ERROR') return 'تعذّر الاتصال بالخادم. تأكد من الإنترنت وحاول مجدداً.'
    return (
      MESSAGES_BY_CODE[this.code] ??
      MESSAGES_BY_STATUS[this.status] ??
      'صار خطأ غير متوقع. حاول مجدداً.'
    )
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}

/** Converts any thrown value (axios or otherwise) into an `ApiError`. */
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error
  if (axios.isAxiosError<ErrorEnvelope>(error)) {
    const status = error.response?.status ?? 0
    const body = error.response?.data?.error
    return new ApiError({
      status,
      code: body?.code ?? (status === 0 ? 'NETWORK_ERROR' : 'HTTP_ERROR'),
      message: body?.message ?? error.message,
      fields: body?.details?.fields,
    })
  }
  return new ApiError({
    status: 0,
    code: 'UNKNOWN',
    message: error instanceof Error ? error.message : 'Unknown error',
  })
}

export function getErrorMessage(error: unknown): string {
  return toApiError(error).userMessage
}

/**
 * Like `getErrorMessage`, but a plain `Error` thrown by our own code keeps its own
 * (already user-facing) message instead of the generic fallback.
 */
export function getErrorText(error: unknown): string {
  if (error instanceof ApiError || axios.isAxiosError(error)) return toApiError(error).userMessage
  if (error instanceof Error && error.message) return error.message
  return toApiError(error).userMessage
}
