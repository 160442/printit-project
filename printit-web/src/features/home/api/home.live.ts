import { liveProductsApi } from '@/features/products/api/products.live'
import type { FeaturedPart } from '../types/home.types'

const FEATURED_COUNT = 6
/** Heights alternate so the masonry gallery keeps its rhythm. */
const RATIOS = [1.4, 0.85, 1.4, 0.85, 0.85, 1.4]

/** "Featured parts" = the first published catalog products that have a photo and stock. */
export async function getLiveFeaturedParts(): Promise<FeaturedPart[]> {
  const products = await liveProductsApi.listParts({ page: 1, limit: 24 })
  return products
    .filter((product) => product.image)
    .map((product) => ({ product, variant: product.variants?.find((item) => item.stock > 0) }))
    .filter(({ variant }) => variant)
    .slice(0, FEATURED_COUNT)
    .map(({ product, variant }, index) => ({
      id: product.id,
      category: product.categoryLabel ?? '',
      title: product.name,
      image: product.image as string,
      ratio: RATIOS[index % RATIOS.length],
      variantId: variant?.id,
      price: variant?.price,
    }))
}
