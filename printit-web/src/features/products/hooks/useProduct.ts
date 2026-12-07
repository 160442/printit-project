import { useQuery } from '@tanstack/react-query'
import { productsApi } from '@/features/products/api/products.api'
import { productKeys } from '@/features/products/api/queryKeys'

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productsApi.getById(id!),
    enabled: Boolean(id),
  })
}
