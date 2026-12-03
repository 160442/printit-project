import { useQuery } from '@tanstack/react-query'
import { productsApi } from '../api/products.api'

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productsApi.getById(id!),
    enabled: Boolean(id),
  })
}
