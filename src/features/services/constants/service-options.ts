import type { LucideIcon } from 'lucide-react'
import { ImagePlus, Wrench } from 'lucide-react'
import { SERVICES_ROUTES } from '../routes'
import type { CustomRequestType } from '../types/custom-request.types'

export interface ServiceOption {
  /** Matches the backend `type` field of POST /custom-requests. */
  type: CustomRequestType
  /** Route the card links to. */
  path: string
  title: string
  description: string
  cta: string
  icon: LucideIcon
}

export const SERVICE_OPTIONS: readonly ServiceOption[] = [
  {
    type: 'FROM_IMAGE',
    path: SERVICES_ROUTES.fromImage,
    title: 'اطلب قطعة من صورة',
    description:
      'لديك صورة للقطعة التي تريدها؟ ارفعها وأخبرنا بالمقاسات، ونعدّ لك عرض سعر للطباعة.',
    cta: 'ابدأ بالصورة',
    icon: ImagePlus,
  },
  {
    type: 'BROKEN_PART',
    path: SERVICES_ROUTES.brokenPart,
    title: 'أصلح قطعة مكسورة',
    description:
      'انكسرت قطعة في جهازك؟ صوّرها مع مكان تركيبها وأخبرنا باسم الجهاز، ونصنع لك بديلًا مناسبًا.',
    cta: 'ابدأ الإصلاح',
    icon: Wrench,
  },
]
