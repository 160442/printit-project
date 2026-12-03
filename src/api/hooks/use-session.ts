import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '../client'
import { toApiError } from '../errors'
import type { LoginInput, SessionUser } from '../types'
import { queryKeys } from './keys'

/**
 * Minimal session hooks until the auth feature provides its own.
 * ASSUMPTION: paths `/auth/me`, `/auth/login`, `/auth/logout` — confirm against swagger.yaml.
 */
export function useSession() {
  return useQuery({
    queryKey: queryKeys.session,
    retry: false,
    queryFn: async (): Promise<SessionUser> => {
      try {
        const { data } = await apiClient.get<SessionUser>('/auth/me')
        return data
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}

export function useLogin() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async (input: LoginInput): Promise<SessionUser> => {
      try {
        const { data } = await apiClient.post<SessionUser>('/auth/login', input)
        return data
      } catch (error) {
        throw toApiError(error)
      }
    },
    onSuccess: (user) => client.setQueryData(queryKeys.session, user),
  })
}

export function useLogout() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async () => {
      await apiClient.post('/auth/logout')
    },
    onSettled: () => client.clear(),
  })
}
