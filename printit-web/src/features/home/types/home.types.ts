import type { Language } from '@/shared/types/common.types'

/** Icons the content can ask for. Mapped to lucide icons in components/HomeIcon.tsx. */
export type HomeIconName =
  | 'camera'
  | 'ruler'
  | 'printer'
  | 'truck'
  | 'wrench'
  | 'lightbulb'
  | 'gift'
  | 'crown'

/** "شو منقدم": the three small cards under the hero. */
export interface ServiceItem {
  id: string
  title: string
  desc: string
  image: string
}

export type SolutionTone = 'light' | 'plum' | 'night'

/** "حلول ذكية…": the four large cards. */
export interface SolutionItem {
  id: string
  tag: string
  title: string
  desc: string
  footer: string
  icon: HomeIconName
  tone: SolutionTone
  image: string
}

/** "بسيطة أكثر مما بتتخيّل": the four numbered steps. */
export interface StepItem {
  id: string
  title: string
  desc: string
  icon: HomeIconName
}

/** "أشياء صغيرة، فرق كبير": one tile of the parts gallery. */
export interface FeaturedPart {
  id: string
  category: string
  title: string
  image: string
  /** width / height of the picture, used to reserve its space before it loads. */
  ratio: number
  /** Real catalog product: the variant added to the cart and its price (live mode only). */
  variantId?: string
  price?: number
  /** Local demo tile shown because the catalog API was unreachable: it cannot go into a real cart. */
  isFallback?: boolean
}

export interface CartAddition {
  partId: string
}

/**
 * Every section of the home page has its own endpoint, so each one loads (and
 * fails) independently instead of the whole page waiting on one big request.
 */
export interface HomeApi {
  getServices: (lang: Language) => Promise<ServiceItem[]>
  getSolutions: (lang: Language) => Promise<SolutionItem[]>
  getSteps: (lang: Language) => Promise<StepItem[]>
  getFeaturedParts: (lang: Language) => Promise<FeaturedPart[]>
  addPartToCart: (partId: string) => Promise<CartAddition>
}
