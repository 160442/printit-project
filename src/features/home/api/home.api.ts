import { env } from '@/shared/lib/env'
import type { HomeApi } from '../types/home.types'
import { homeHttp } from './home.http'
import { homeMock } from './home.mock'

/**
 * The content endpoints are not in the backend contract yet. Until they are,
 * a failed (or empty) response falls back to the built-in content so the page
 * never shows holes. Remove the fallback once the endpoints are live.
 */
async function withFallback<T>(
  request: () => Promise<T[]>,
  fallback: () => Promise<T[]>,
): Promise<T[]> {
  try {
    const data = await request()
    if (Array.isArray(data) && data.length > 0) return data
  } catch {
    // endpoint missing or down: use the local content below
  }
  return fallback()
}

const liveApi: HomeApi = {
  getServices: (lang) =>
    withFallback(() => homeHttp.getServices(lang), () => homeMock.getServices(lang)),
  getSolutions: (lang) =>
    withFallback(() => homeHttp.getSolutions(lang), () => homeMock.getSolutions(lang)),
  getSteps: (lang) =>
    withFallback(() => homeHttp.getSteps(lang), () => homeMock.getSteps(lang)),
  getFeaturedParts: (lang) =>
    withFallback(() => homeHttp.getFeaturedParts(lang), () => homeMock.getFeaturedParts(lang)),
  // Adding to the cart must really reach the server, so no fallback here.
  addPartToCart: homeHttp.addPartToCart,
}

export const homeApi: HomeApi = env.useMockApi ? homeMock : liveApi
