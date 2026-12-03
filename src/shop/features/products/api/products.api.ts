import { apiClient } from '@/shop/shared/lib/axios'
import type { PartFilters, Product } from '@/shop/shared/types'

export const productsApi = {
  listParts: async (filters: PartFilters): Promise<Product[]> =>
    (
      await apiClient.get<Product[]>('/parts', {
        params: {
          search: filters.search,
          kinds: filters.kinds?.join(','),
        },
      })
    ).data,

  getById: async (id: string): Promise<Product | null> =>
    (await apiClient.get<Product | null>(`/products/${id}`)).data,
}
