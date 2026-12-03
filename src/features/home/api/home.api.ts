import type { HomeApi } from '../types/home.types'
import { homeMock } from './home.mock'

/** The backend has no home-content or cart endpoints, so this stays local. */
export const homeApi: HomeApi = homeMock
