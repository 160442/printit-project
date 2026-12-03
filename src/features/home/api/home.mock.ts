import { delay } from '@/shared/lib/delay'
import { dictionaries } from '@/shared/i18n/dictionaries'
import type { Language } from '@/shared/types/common.types'
import type {
  FeaturedPart,
  HomeApi,
  HomeIconName,
  ServiceItem,
  SolutionItem,
  SolutionTone,
  StepItem,
} from '../types/home.types'

/**
 * The parts of the content that are not translated text (pictures, icons,
 * colours). In the real API these come from the server together with the text.
 * Replace the files in /public/images/home with the final renders — same names,
 * or change the paths here.
 */
const IMG = '/images/home'

const SERVICE_IMAGES: Record<string, string> = {
  ideas: `${IMG}/vase.svg`,
  gifts: `${IMG}/gift.svg`,
  spare: `${IMG}/bracket.svg`,
}

const SOLUTION_META: Record<string, { icon: HomeIconName; tone: SolutionTone; image: string }> = {
  repair: { icon: 'wrench', tone: 'light', image: `${IMG}/repair.svg` },
  gifts: { icon: 'gift', tone: 'plum', image: `${IMG}/gift.svg` },
  custom: { icon: 'lightbulb', tone: 'light', image: `${IMG}/design.svg` },
  rare: { icon: 'crown', tone: 'night', image: `${IMG}/prosthetic.svg` },
}

const STEP_ICONS: Record<string, HomeIconName> = {
  photo: 'camera',
  measure: 'ruler',
  review: 'printer',
  deliver: 'truck',
}

const PART_META: Record<string, { image: string; ratio: number }> = {
  gear: { image: `${IMG}/parts/gear.svg`, ratio: 0.85 },
  'pencil-cup': { image: `${IMG}/parts/pencil-cup.svg`, ratio: 1.4 },
  handle: { image: `${IMG}/parts/handle.svg`, ratio: 1.4 },
  vase: { image: `${IMG}/parts/vase.svg`, ratio: 0.85 },
  bracket: { image: `${IMG}/parts/bracket.svg`, ratio: 0.85 },
  gift: { image: `${IMG}/parts/gift.svg`, ratio: 1.4 },
}

// Different latencies so the sections visibly arrive on their own.
export const homeMock: HomeApi = {
  async getServices(lang: Language): Promise<ServiceItem[]> {
    await delay(300)
    return dictionaries[lang].home.services.items.map((item) => ({
      ...item,
      image: SERVICE_IMAGES[item.id],
    }))
  },

  async getSolutions(lang: Language): Promise<SolutionItem[]> {
    await delay(500)
    return dictionaries[lang].home.solutions.items.map((item) => ({
      ...item,
      ...SOLUTION_META[item.id],
    }))
  },

  async getSteps(lang: Language): Promise<StepItem[]> {
    await delay(250)
    return dictionaries[lang].home.steps.items.map((item) => ({
      ...item,
      icon: STEP_ICONS[item.id],
    }))
  },

  async getFeaturedParts(lang: Language): Promise<FeaturedPart[]> {
    await delay(700)
    return dictionaries[lang].home.parts.items.map((item) => ({
      ...item,
      ...PART_META[item.id],
    }))
  },

  async addPartToCart(partId: string) {
    await delay(600)
    return { partId }
  },
}
