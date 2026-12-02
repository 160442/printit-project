import { useMutation, useQuery } from '@tanstack/react-query'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { homeApi } from '../api/home.api'

/**
 * One hook (and one request) per section. Sections render as soon as their own
 * data arrives, and the language is part of the key so switching it refetches
 * the right text.
 */
export function useServices() {
  const { lang } = useTranslation()
  return useQuery({
    queryKey: ['home', 'services', lang],
    queryFn: () => homeApi.getServices(lang),
  })
}

export function useSolutions() {
  const { lang } = useTranslation()
  return useQuery({
    queryKey: ['home', 'solutions', lang],
    queryFn: () => homeApi.getSolutions(lang),
  })
}

export function useSteps() {
  const { lang } = useTranslation()
  return useQuery({
    queryKey: ['home', 'steps', lang],
    queryFn: () => homeApi.getSteps(lang),
  })
}

export function useFeaturedParts() {
  const { lang } = useTranslation()
  return useQuery({
    queryKey: ['home', 'featured-parts', lang],
    queryFn: () => homeApi.getFeaturedParts(lang),
  })
}

/** TODO: move to features/cart once the cart feature exists. */
export function useAddToCart() {
  return useMutation({ mutationFn: (partId: string) => homeApi.addPartToCart(partId) })
}
