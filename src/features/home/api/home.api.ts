import { env } from '@/shared/lib/env'
import type { HomeApi } from '../types/home.types'
import { getLiveFeaturedParts } from './home.live'
import { homeMock } from './home.mock'

/**
 * The backend has no home-content endpoints (marketing text, icons) and no cart endpoint
 * (the cart lives in the browser), so those stay local. In live mode the featured parts
 * come from the real catalog so "add to cart" puts a real variant in the cart.
 */
export const homeApi: HomeApi = env.useMockApi
  ? homeMock
  : {
      ...homeMock,
      getFeaturedParts: () => getLiveFeaturedParts(),
      addPartToCart: async (partId) => ({ partId }),
    }
