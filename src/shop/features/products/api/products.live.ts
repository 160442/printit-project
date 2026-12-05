import { apiClient } from '@/shared/lib/axios'
import { getApiErrorStatus } from '@/shared/lib/apiError'
import { env } from '@/shared/lib/env'
import type {
  PartFilters,
  PartKind,
  PartMaterial,
  Product,
  ProductVariant,
} from '@/shop/shared/types'

/**
 * Real catalog (FRONTEND_FULL_FLOW_AR.md §3):
 *   GET /categories           active categories
 *   GET /products?page&limit&categoryId&search   published products
 *   GET /products/{id}        one product (unpublished → 404)
 *   GET /media/{key}          public image
 *
 * Field names follow swagger.yaml (Product.title, ProductVariant.price, ProductImage.url).
 */

interface ApiCategory {
  id: string
  name?: string
  slug?: string
}

interface ApiImage {
  id?: string
  key?: string
  url?: string
  sortOrder?: number
}

interface ApiVariant {
  id: string
  name?: string | null
  sku?: string | null
  material?: string | null
  color?: string | null
  price?: string | number | null
  unitPrice?: string | number | null
  stockQuantity?: number | null
  fulfillmentMode?: string | null
  isActive?: boolean | null
  /** Server-derived: variant active AND product active AND (MADE_TO_ORDER OR stock > 0). */
  isAvailable?: boolean | null
}

interface ApiProduct {
  id: string
  /** Product name in the backend contract (swagger: Product.title). */
  title: string
  description?: string | null
  isActive?: boolean | null
  categoryId?: string | null
  category?: ApiCategory | null
  images?: ApiImage[] | null
  variants?: ApiVariant[] | null
}

interface ApiList<T> {
  data: T[]
  pagination?: { page: number; limit: number; total: number | string }
}

const PAGE_SIZE = 50
const LIST_TIMEOUT_MS = 12_000
const MAX_PAGES = 10

/* ------------------------------------------------------------------ categories */

let categoriesCache: Promise<ApiCategory[]> | null = null

function listCategories(): Promise<ApiCategory[]> {
  if (categoriesCache) return categoriesCache
  const request = apiClient
    .get<ApiList<ApiCategory> | ApiCategory[]>('/categories')
    .then(({ data }) => (Array.isArray(data) ? data : (data.data ?? [])))
    .catch((): ApiCategory[] => {
      categoriesCache = null // do not cache a failure
      return []
    })
  categoriesCache = request
  return request
}

/** Keywords that tie a backend category name to the library's four filter chips. */
const KIND_KEYWORDS: Record<PartKind, string[]> = {
  home: ['بيت', 'منزل', 'home', 'house'],
  workshop: ['ورش', 'workshop'],
  gifts: ['هدي', 'هداي', 'gift'],
  spare: ['بديل', 'spare', 'replacement'],
}

function kindOf(categoryName: string | undefined): PartKind | undefined {
  if (!categoryName) return undefined
  const name = categoryName.toLowerCase()
  return (Object.keys(KIND_KEYWORDS) as PartKind[]).find((kind) =>
    KIND_KEYWORDS[kind].some((word) => name.includes(word)),
  )
}

/* ------------------------------------------------------------------ mapping */

const MATERIALS: PartMaterial[] = ['PETG', 'PLA', 'ABS']

const toNumber = (value: string | number | null | undefined) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

/** Public image URL. `key` may contain slashes: encode each segment, not the separators. */
export function mediaUrl(image: ApiImage | undefined): string | undefined {
  if (!image) return undefined
  // The server answers a root path such as `/media/{id}` (outside /api/v1).
  const path =
    image.url ??
    (image.key ? `/media/${image.key.split('/').map(encodeURIComponent).join('/')}` : undefined)
  if (!path) return undefined
  // Absolute VITE_API_URL: the image lives on the API's origin, not the website's.
  if (path.startsWith('/') && /^https?:/.test(env.apiUrl)) return new URL(path, env.apiUrl).href
  return path
}

/** Only variants the checkout accepts: active and IN_STOCK (MADE_TO_ORDER is for custom quotes). */
function orderableVariants(product: ApiProduct): ProductVariant[] {
  return (product.variants ?? [])
    .filter(
      (variant) =>
        variant.isActive !== false && (variant.fulfillmentMode ?? 'IN_STOCK') === 'IN_STOCK',
    )
    .map((variant) => ({
      id: variant.id,
      color: variant.color ?? undefined,
      material: variant.material ?? undefined,
      price: toNumber(variant.price ?? variant.unitPrice),
      // isAvailable is the server's verdict: never offer a variant it says cannot be sold.
      stock: variant.isAvailable === false ? 0 : (variant.stockQuantity ?? 0),
    }))
}

export function mapProduct(product: ApiProduct, categories: ApiCategory[]): Product | null {
  if (product.isActive === false) return null
  const variants = orderableVariants(product)
  if (variants.length === 0) return null

  const category =
    product.category ?? categories.find((item) => item.id === product.categoryId) ?? undefined
  const inStock = variants.filter((variant) => variant.stock > 0)
  const cheapest = Math.min(...(inStock.length ? inStock : variants).map((variant) => variant.price))
  const first = variants[0]
  const materialText = first.material
  const material = MATERIALS.find((item) => item === materialText?.toUpperCase())
  const colors = [...new Set(variants.map((variant) => variant.color).filter(Boolean))] as string[]

  const specs: Product['specs'] = []
  if (materialText) specs.push({ label: 'الخامة', value: materialText })
  if (colors.length) specs.push({ label: 'الألوان', value: colors.join('، ') })

  return {
    id: product.id,
    name: product.title,
    brand: 'Print It',
    category: 'ready',
    price: cheapest,
    rating: 0,
    reviews: 0,
    description: product.description ?? '',
    specs,
    partKind: kindOf(category?.name),
    categoryLabel: category?.name,
    material,
    subtitle: [materialText].filter(Boolean).join(' · ') || undefined,
    image: mediaUrl([...(product.images ?? [])].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))[0]),
    colors: colors.length ? colors : undefined,
    variants,
  }
}

/* ------------------------------------------------------------------ requests */

async function fetchAllProducts(search: string): Promise<ApiProduct[]> {
  const all: ApiProduct[] = []
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const { data } = await apiClient.get<ApiList<ApiProduct>>('/products', {
      params: { page, limit: PAGE_SIZE, ...(search ? { search: search.slice(0, 120) } : {}) },
      // Show the local fallback instead of a 30 s spinner when the server is asleep or down.
      timeout: LIST_TIMEOUT_MS,
    })
    all.push(...data.data)
    const total = Number(data.pagination?.total ?? 0)
    if (data.data.length < PAGE_SIZE || all.length >= total) break
  }
  return all
}

export const liveProductsApi = {
  listParts: async (filters: PartFilters): Promise<Product[]> => {
    const [products, categories] = await Promise.all([
      fetchAllProducts(filters.search?.trim() ?? ''),
      listCategories(),
    ])
    const parts = products
      .map((product) => mapProduct(product, categories))
      .filter((part): part is Product => part !== null)

    const kinds = filters.kinds ?? []
    if (kinds.length === 0) return parts
    // If no backend category matches any chip, show everything rather than an empty page.
    const classified = parts.some((part) => part.partKind)
    return classified ? parts.filter((part) => part.partKind && kinds.includes(part.partKind)) : parts
  },

  getById: async (id: string): Promise<Product | null> => {
    try {
      const [{ data }, categories] = await Promise.all([
        apiClient.get<ApiProduct>(`/products/${id}`),
        listCategories(),
      ])
      return mapProduct(data, categories)
    } catch (error) {
      // Unpublished / missing products answer 404: the page shows "not found".
      if (getApiErrorStatus(error) === 404) return null
      throw error
    }
  },
}
