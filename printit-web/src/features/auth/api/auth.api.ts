import { env } from '@/shared/lib/env'
import type { AuthApi } from '../types/auth.types'
import { authHttp } from './auth.http'
import { authMock } from './auth.mock'

export const authApi: AuthApi = env.useMockApi ? authMock : authHttp
