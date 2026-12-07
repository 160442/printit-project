import brokenPartIcon from '../assets/icon-broken-part.svg'
import newIdeaIcon from '../assets/icon-new-idea.svg'
import { SERVICES_ROUTES } from '../routes'
import type { CustomRequestType } from '../types/custom-request.types'

/** One selectable order type of step 1. */
export interface OrderTypeOption {
  /** Matches the backend `type` field of POST /custom-requests. */
  type: CustomRequestType
  /** Route of the order flow this option leads to. */
  path: string
  icon: { src: string; width: number; height: number }
  title: string
  description: string
}

/** Figma order: the first option is rendered at the RTL start (right side). */
export const ORDER_TYPE_OPTIONS: readonly OrderTypeOption[] = [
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

/** Summary labels of the review step. */
export const ORDER_TYPE_LABELS: Record<CustomRequestType, string> = {
  BROKEN_PART: 'طلب قطعة مكسورة',
  FROM_IMAGE: 'طلب قطعة من فكرة أو تصميم جديد',
}

export const ORDER_TYPE_COPY = {
  groupLabel: 'نوع الطلب',
  cardTitle: 'كيف بتبدأ حكاية قطعتك؟',
} as const
