import { apiClient } from '@/shared/lib/axios'
import type { AppNotification, NotificationsResponse } from '../types/notification.types'

/**
 * Notifications run on local mock data for now (the backend endpoint is not ready).
 * When the backend is ready, set this to false and the real /notifications calls below are used.
 */
const USE_MOCK_NOTIFICATIONS = true

const mockNotifications: AppNotification[] = [
  { id: 'mock-1', orderId: 'ORD-1024', type: 'ORDER_STATUS_CHANGED', title: 'طلبك جاهز للتسليم', message: 'انتهينا من تجهيز القطعة الخاصة بك.', readAt: null, createdAt: new Date(Date.now() - 2 * 60_000).toISOString() },
  { id: 'mock-2', orderId: 'ORD-1023', type: 'ORDER_STATUS_CHANGED', title: 'تم شحن طلبك', message: 'طلبك الآن في طريقه إليك.', readAt: null, createdAt: new Date(Date.now() - 15 * 60_000).toISOString() },
  { id: 'mock-3', orderId: 'ORD-1022', type: 'ORDER_STATUS_CHANGED', title: 'طلبك قيد التحضير', message: 'بدأنا العمل على طلبك.', readAt: new Date(Date.now() - 60 * 60_000).toISOString(), createdAt: new Date(Date.now() - 60 * 60_000).toISOString() },
]

const mockApi = {
  async list(page = 1, limit = 20): Promise<NotificationsResponse> {
    const start = (page - 1) * limit
    return { data: mockNotifications.slice(start, start + limit), pagination: { page, limit, total: mockNotifications.length } }
  },
  async unreadCount(): Promise<number> {
    return mockNotifications.filter((item) => !item.readAt).length
  },
  async markRead(id: string): Promise<AppNotification> {
    const item = mockNotifications.find((notification) => notification.id === id)
    if (!item) throw new Error('Notification not found')
    item.readAt = new Date().toISOString()
    return item
  },
  async markAllRead(): Promise<{ updatedCount: number }> {
    let updatedCount = 0
    mockNotifications.forEach((item) => {
      if (!item.readAt) { item.readAt = new Date().toISOString(); updatedCount += 1 }
    })
    return { updatedCount }
  },
}

export const notificationsApi = {
  list: async (page = 1, limit = 20) => {
    if (USE_MOCK_NOTIFICATIONS) return mockApi.list(page, limit)
    const { data } = await apiClient.get<NotificationsResponse>('/notifications', { params: { page, limit } })
    return data
  },
  unreadCount: async () => {
    if (USE_MOCK_NOTIFICATIONS) return mockApi.unreadCount()
    const { data } = await apiClient.get<{ count: number }>('/notifications/unread-count')
    return data.count
  },
  markRead: async (id: string) => {
    if (USE_MOCK_NOTIFICATIONS) return mockApi.markRead(id)
    const { data } = await apiClient.patch<AppNotification>(`/notifications/${encodeURIComponent(id)}/read`)
    return data
  },
  markAllRead: async () => {
    if (USE_MOCK_NOTIFICATIONS) return mockApi.markAllRead()
    const { data } = await apiClient.patch<{ updatedCount: number }>('/notifications/read-all')
    return data
  },
}
