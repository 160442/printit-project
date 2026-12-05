import { env } from '@/shared/lib/env'
import type { HomeApi } from '../types/home.types'
import { getLiveFeaturedParts } from './home.live'
import { homeMock } from './home.mock'

/**
 * The backend has no home-content endpoints (marketing text, icons) and no cart endpoint
 * (the cart lives in the browser), so those stay local. In live mode the featured parts
 * come from the real catalog so "add to cart" puts a real variant in the cart; if the catalog
 * is unreachable or empty the gallery shows the same tiles from local demo content.
 */
export const homeApi: HomeApi = env.useMockApi
  ? homeMock
  : {
      ...homeMock,
      getFeaturedParts: async (lang) => {
        try {
          const parts = await getLiveFeaturedParts()
          if (parts.length > 0) return parts
        } catch {
          // The catalog is unreachable: fall through to the local tiles below.
        }
        const fallback = await homeMock.getFeaturedParts(lang)
        return fallback.map((part) => ({ ...part, isFallback: true }))
      },
      addPartToCart: async (partId) => ({ partId }),
    }
