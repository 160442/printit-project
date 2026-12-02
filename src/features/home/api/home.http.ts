import { apiClient } from '@/shared/lib/axios'
import type { Language } from '@/shared/types/common.types'
import type {
  FeaturedPart,
  HomeApi,
  ServiceItem,
  SolutionItem,
  StepItem,
} from '../types/home.types'

// NOTE: these endpoints are not in the OpenAPI contract (v1.4) yet. Adjust the
// paths / response shapes here once the backend defines them. Each section has
// its own request on purpose.
export const homeHttp: HomeApi = {
  async getServices(lang: Language) {
    const { data } = await apiClient.get<ServiceItem[]>('/home/services', { params: { lang } })
    return data
  },

  async getSolutions(lang: Language) {
    const { data } = await apiClient.get<SolutionItem[]>('/home/solutions', { params: { lang } })
    return data
  },

  async getSteps(lang: Language) {
    const { data } = await apiClient.get<StepItem[]>('/home/steps', { params: { lang } })
    return data
  },

  async getFeaturedParts(lang: Language) {
    const { data } = await apiClient.get<FeaturedPart[]>('/home/featured-parts', {
      params: { lang },
    })
    return data
  },

  async addPartToCart(partId: string) {
    const { data } = await apiClient.post<{ partId: string }>('/cart/items', { partId })
    return data
  },
}
