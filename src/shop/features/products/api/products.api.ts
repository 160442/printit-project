import { env } from '@/shared/lib/env'
import { apiClient } from '@/shop/shared/lib/axios'
import type { PartFilters, Product } from '@/shop/shared/types'
import { getFallbackPart, getFallbackParts } from '../lib/fallback'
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

/**
 * Real backend with a local safety net: if the request fails, or the catalog is empty and nothing
 * was searched for, the library shows the demo models in the same design instead of an error page.
 */
const liveProductsApiWithFallback = {
  listParts: async (filters: PartFilters): Promise<Product[]> => {
    try {
      const parts = await liveProductsApi.listParts(filters)
      const isFiltered = Boolean(filters.search?.trim()) || (filters.kinds?.length ?? 0) > 0
      return parts.length === 0 && !isFiltered ? getFallbackParts(filters) : parts
    } catch {
      return getFallbackParts(filters)
    }
  },

  getById: async (id: string): Promise<Product | null> => {
    try {
      return (await liveProductsApi.getById(id)) ?? getFallbackPart(id)
    } catch (error) {
      const fallback = getFallbackPart(id)
      if (fallback) return fallback
      throw error
    }
  },
}

/** Real backend (GET /products, /categories) unless VITE_USE_MOCK_API=true. */
export const productsApi = env.useMockApi ? mockProductsApi : liveProductsApiWithFallback
