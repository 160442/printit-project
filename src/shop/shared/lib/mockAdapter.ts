/**
 * Mock backend used until the real API is ready.
 *
 * It answers the same URLs the real API will (see API_CONTRACT.md), so switching over is a
 * config change only: set VITE_API_URL and `axios.ts` stops using this adapter.
 *
 * State lives in memory (resets on reload) except what the stores already persist.
 */
import type { AxiosAdapter, AxiosResponse } from 'axios'
import {
  demoUser,
  libraryParts,
  orders,
  trackingFor,
} from '@/shop/shared/mocks/data'
import type { User } from '@/shop/shared/types'
import { delay, makeId } from './utils'

type Params = Record<string, unknown> | undefined
type Body = Record<string, unknown>

class MockHttpError extends Error {
  status: number
  constructor(message: string, status = 400) {
    super(message)
    this.status = status
  }
}

/* ------------------------------------------------------------------ helpers */

function paramString(params: Params, key: string): string {
  const value = params?.[key]
  return typeof value === 'string' ? value : ''
}

function parseBody(data: unknown): Body {
  if (typeof data === 'string' && data) {
    try {
      return JSON.parse(data) as Body
    } catch {
      return {}
    }
  }
  return typeof data === 'object' && data !== null ? (data as Body) : {}
}

const str = (body: Body, key: string) => (typeof body[key] === 'string' ? (body[key] as string) : '')

/* ------------------------------------------------------------------ auth */

interface Account extends User {
  password: string
}

const accounts: Account[] = [{ ...demoUser, password: '123456' }]

function publicUser(account: Account): User {
  const { id, name, email, phone } = account
  return { id, name, email, phone }
}

function login(body: Body) {
  const email = str(body, 'email').trim().toLowerCase()
  const account = accounts.find((item) => item.email.toLowerCase() === email)
  if (!account || account.password !== str(body, 'password')) {
    throw new MockHttpError('البريد الإلكتروني أو كلمة المرور غير صحيحة', 401)
  }
  return { user: publicUser(account), token: `mock-token-${account.id}` }
}

function register(body: Body) {
  const email = str(body, 'email').trim().toLowerCase()
  if (accounts.some((item) => item.email.toLowerCase() === email)) {
    throw new MockHttpError('هذا البريد مسجّل لدينا مسبقاً، جرّب تسجيل الدخول', 409)
  }
  const account: Account = {
    id: makeId('U'),
    name: str(body, 'name').trim(),
    email,
    phone: str(body, 'phone').trim(),
    password: str(body, 'password'),
  }
  accounts.push(account)
  return { user: publicUser(account), token: `mock-token-${account.id}` }
}

function verify(body: Body) {
  if (str(body, 'code') !== '123456') throw new MockHttpError('الرمز غير صحيح، جرّب 123456', 422)
  return { verified: true }
}

/* ------------------------------------------------------------------ router */

function resolve(url: string, method: string, params: Params, body: Body): unknown {
  const path = url.replace(/^\/api/, '').replace(/\?.*$/, '')

  /* ----- library ----- */
  if (method === 'get' && path === '/parts') {
    const search = paramString(params, 'search').trim().toLowerCase()
    const kinds = paramString(params, 'kinds') ? paramString(params, 'kinds').split(',') : []
    return libraryParts.filter((part) => {
      const haystack = [
        part.name,
        part.categoryLabel ?? '',
        part.subtitle ?? '',
        part.material ?? '',
        ...(part.keywords ?? []),
      ]
        .join(' ')
        .toLowerCase()
      return (
        (!search || haystack.includes(search)) &&
        (kinds.length === 0 || (part.partKind !== undefined && kinds.includes(part.partKind)))
      )
    })
  }
  if (method === 'get' && path.startsWith('/products/')) {
    const id = path.split('/')[2]
    return libraryParts.find((product) => product.id === id) ?? null
  }

  /* ----- orders ----- */
  if (method === 'get' && path === '/orders') return orders
  if (method === 'get' && path.startsWith('/orders/') && path.endsWith('/tracking')) {
    const order = orders.find((item) => item.id === path.split('/')[2]) ?? orders[1]
    return trackingFor(order.status)
  }
  if (method === 'get' && path.startsWith('/orders/')) {
    const id = path.split('/')[2]
    const found = orders.find((order) => order.id === id)
    if (found) return found
    // Orders created through the mock checkout (OR-…) reuse the in-production demo order.
    return id?.startsWith('OR-') ? { ...orders[1], id } : null
  }
  if (method === 'post' && path === '/checkout') return { orderId: makeId('OR') }

  /* ----- custom requests (demo prices) ----- */
  if (method === 'post' && path === '/quote') return { id: makeId('QT') }
  if (method === 'get' && path.startsWith('/quote/')) {
    const lines = [
      { label: 'التصميم', amount: 25000 },
      { label: 'الطباعة والخامة', amount: 40000 },
      { label: 'التوصيل', amount: 10000 },
    ]
    return {
      id: path.split('/')[2],
      partName: 'قطعة مخصّصة',
      validUntil: 'سبعة أيام من تاريخ الإرسال',
      lines,
      total: lines.reduce((sum, line) => sum + line.amount, 0),
    }
  }

  /* ----- auth ----- */
  if (method === 'post' && path === '/auth/login') return login(body)
  if (method === 'post' && path === '/auth/register') return register(body)
  if (method === 'post' && path === '/auth/verify') return verify(body)
  if (method === 'post' && path === '/auth/forgot-password') return { sent: true }

  return null
}

export const mockAdapter: AxiosAdapter = async (config) => {
  await delay(280 + Math.round(Math.random() * 220))
  const data = resolve(
    config.url ?? '',
    (config.method ?? 'get').toLowerCase(),
    config.params as Params,
    parseBody(config.data),
  )
  const response: AxiosResponse = {
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
  }
  return response
}
