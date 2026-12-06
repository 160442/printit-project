import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { notificationsApi } from '../api/notifications.api'

const notificationsKey = ['notifications']

export function useNotifications(enabled: boolean) {
  const queryClient = useQueryClient()
  const list = useQuery({
    queryKey: [...notificationsKey, 'list'],
    queryFn: () => notificationsApi.list(1, 20),
    enabled,
    refetchInterval: enabled ? 45_000 : false,
    refetchIntervalInBackground: false,
  })
  const unread = useQuery({
    queryKey: [...notificationsKey, 'unread-count'],
    queryFn: notificationsApi.unreadCount,
    enabled,
    refetchInterval: enabled ? 45_000 : false,
    refetchIntervalInBackground: false,
  })
  const refresh = () => queryClient.invalidateQueries({ queryKey: notificationsKey })
  const markRead = useMutation({ mutationFn: notificationsApi.markRead, onSuccess: refresh })
  const markAllRead = useMutation({ mutationFn: notificationsApi.markAllRead, onSuccess: refresh })
  return { list, unread, markRead, markAllRead }
}
