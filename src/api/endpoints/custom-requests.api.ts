import { apiClient } from '../client'
import type { CustomRequestDto } from '../types'

export async function getCustomRequest(id: string): Promise<CustomRequestDto> {
  const { data } = await apiClient.get<CustomRequestDto>(`/custom-requests/${id}`)
  return data
}
