import { useQuery } from '@tanstack/react-query'
import { useDebounce } from '@/shop/shared/hooks'
import type { PartFilters } from '@/shop/shared/types'
import { productsApi } from '../api/products.api'

export function useParts(filters: PartFilters = {}) {
  const search = useDebounce(filters.search ?? '', 300)
  const kinds = filters.kinds ?? []

  return useQuery({
    queryKey: ['parts', search, kinds.join(',')],
    queryFn: () => productsApi.listParts({ search, kinds }),
    placeholderData: (previous) => previous,
  })
}
