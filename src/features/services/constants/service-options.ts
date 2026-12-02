import brokenPartIcon from '../assets/icon-broken-part.svg'
import newIdeaIcon from '../assets/icon-new-idea.svg'
import { SERVICES_ROUTES } from '../routes'
import type { CustomRequestType } from '../types/custom-request.types'

/** One selectable request type of the Request Type Selection screen. */
export interface ServiceOption {
  /** Matches the backend `type` field of POST /custom-requests. */
  type: CustomRequestType
  /** Route of the request flow this option leads to. */
  path: string
  /** Brand illustration (URL of the SVG) and its size in px from the Figma spec. */
  icon: { src: string; width: number; height: number }
  title: string
  description: string
}

/** Option order matches Figma (first option is rendered at the RTL start). */
export const SERVICE_OPTIONS: readonly ServiceOption[] = [
  {
    type: 'BROKEN_PART',
    path: SERVICES_ROUTES.brokenPart,
    icon: { src: brokenPartIcon, width: 46, height: 46 },
    title: 'عندي قطعة مكسورة',
    description: 'خلّينا نعطيها فرصة تانية.',
  },
  {
    type: 'FROM_IMAGE',
    path: SERVICES_ROUTES.fromImage,
    icon: { src: newIdeaIcon, width: 39, height: 40 },
    title: 'عندي فكرة أو تصميم جديد',
    description: 'وقتها تصير بإيدك.',
  },
]

/** Copy of the Request Type Selection screen that is not shared with the Review stage. */
export const REQUEST_TYPE_SELECTION_COPY = {
  cardTitle: 'كيف بتبدأ حكاية قطعتك؟',
  groupLabel: 'نوع الطلب',
  next: 'التالي',
  heading: 'خلّينا نصنعها سوا.',
  intro: 'ما بدها خبرة. بدها فكرة.',
} as const