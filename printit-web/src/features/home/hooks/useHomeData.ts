import { useMutation, useQuery } from '@tanstack/react-query'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { homeApi } from '../api/home.api'

/**
 * One hook (and one request) per section. Sections render as soon as their own
 * data arrives, and the language is part of the key so switching it refetches
 * the right text.
 */
export function useServices(enabled = true) {
  const { lang } = useTranslation()
  return useQuery({
    queryKey: ['home', 'services', lang],
    queryFn: () => homeApi.getServices(lang),
    enabled,
  })
}

export function useSolutions(enabled = true) {
  const { lang } = useTranslation()
  return useQuery({
    queryKey: ['home', 'solutions', lang],
    queryFn: () => homeApi.getSolutions(lang),
    enabled,
  })
}

export function useSteps(enabled = true) {
  const { lang } = useTranslation()
  return useQuery({
    queryKey: ['home', 'steps', lang],
    queryFn: () => homeApi.getSteps(lang),
    enabled,
  })
}

export function useFeaturedParts(enabled = true) {
  const { lang } = useTranslation()
  return useQuery({
    queryKey: ['home', 'featured-parts', lang],
    queryFn: () => homeApi.getFeaturedParts(lang),
    enabled,
  })
}

/** TODO: move to features/cart once the cart feature exists. */
export function useAddToCart() {
  return useMutation({ mutationFn: (partId: string) => homeApi.addPartToCart(partId) })
}
