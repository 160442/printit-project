import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createCustomRequest } from '../api/custom-request.api'
import type { CreateCustomRequestInput } from '../types/custom-request.types'
import { quoteKeys } from '@/features/quote/api/queryKeys'

/** Create a custom request using the shared authenticated API client. */
export function useCreateCustomRequest() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateCustomRequestInput) => createCustomRequest(input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: quoteKeys.requests }),
        queryClient.invalidateQueries({ queryKey: ['custom-requests'] }),
      ])
    },
  })
}
