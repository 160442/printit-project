import { env } from '@/shared/lib/env'
import { apiClient } from '@/shop/shared/lib/axios'
import type { PartFilters, Product } from '@/shop/shared/types'
import { liveProductsApi } from './products.live'

const mockProductsApi = {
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

/** Real backend (GET /products, /categories) unless VITE_USE_MOCK_API=true. */
export const productsApi = env.useMockApi ? mockProductsApi : liveProductsApi
