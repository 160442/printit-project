export type NotificationType = 'ORDER_STATUS_CHANGED'

export interface AppNotification {
  id: string
  orderId: string
  type: NotificationType
  title: string
  message: string
  readAt: string | null
  createdAt: string
}

export interface NotificationsResponse {
  data: AppNotification[]
  pagination: { page: number; limit: number; total: number }
}
