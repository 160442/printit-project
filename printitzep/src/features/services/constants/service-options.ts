import type { LucideIcon } from 'lucide-react'
import { Package, Plus } from 'lucide-react'
import { SERVICES_ROUTES } from '../routes'
import type { CustomRequestType } from '../types/custom-request.types'

/** One selectable request type of the Request Type Selection screen. */
export interface ServiceOption {
  /** Matches the backend `type` field of POST /custom-requests. */
  type: CustomRequestType
  /** Route of the request flow this option leads to. */
  path: string
  icon: LucideIcon
  title: string
  description: string
}

/** Option order matches Figma (first option is rendered at the RTL start). */
export const SERVICE_OPTIONS: readonly ServiceOption[] = [
  {
    type: 'BROKEN_PART',
    path: SERVICES_ROUTES.brokenPart,
    icon: Package,
    title: 'عندي قطعة مكسورة',
    description: 'خلّينا نعطيها فرصة تانية.',
  },
  {
    type: 'FROM_IMAGE',
    path: SERVICES_ROUTES.fromImage,
    icon: Plus,
    title: 'عندي فكرة أو تصميم جديد',
    description: 'وقتها تصير بإيدك.',
  },
]

/** Copy of the Request Type Selection screen that is not shared with the Review stage. */
export const REQUEST_TYPE_SELECTION_COPY = {
  cardTitle: 'كيف بتبدأ حكاية قطعتك؟',
  groupLabel: 'نوع الطلب',
  next: 'الخطوة التالية',
} as const