import { libraryParts } from '@/shop/shared/mocks/data'
import type { PartFilters, Product } from '@/shop/shared/types'

/**
 * Safety net for the library: when the catalog API is unreachable (or has no products yet) the
 * page still shows the same cards, built from the local demo models. They are flagged
 * `isFallback`, so they can be viewed but never added to a real cart.
 */
const fallbackParts: Product[] = libraryParts.map((part) => ({ ...part, isFallback: true }))

export function getFallbackParts(filters: PartFilters = {}): Product[] {
  const search = (filters.search ?? '').trim().toLowerCase()
  const kinds = filters.kinds ?? []

  return fallbackParts.filter((part) => {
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

export function getFallbackPart(id: string): Product | null {
  return fallbackParts.find((part) => part.id === id) ?? null
}
