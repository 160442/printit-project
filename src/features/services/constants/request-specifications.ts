import type {
  RequestColor,
  RequestMaterial,
  RequestSpecificationsValues,
} from '../types/request-specifications.types'

/** Figma screen 04: Hard material + Purple colour are selected by default. */
export const DEFAULT_REQUEST_SPECIFICATIONS: RequestSpecificationsValues = {
  material: 'HARD',
  color: 'PURPLE',
}

/** Quantity is no longer asked in the flow; the backend minimum is used. */
export const DEFAULT_REQUEST_QUANTITY = 1

/** Right-to-left order, as shown in Figma. */
export const MATERIAL_OPTIONS: readonly {
  value: RequestMaterial
  label: string
  description: string
}[] = [
  { value: 'HARD', label: 'قاسية', description: 'للنماذج والقطع الثابتة' },
  { value: 'FLEXIBLE', label: 'مرنة', description: 'للقطع التي تحتاج انثناء' },
  {
    value: 'HEAT_RESISTANT',
    label: 'مقاومة للحرارة',
    description: 'للظروف الحرارية بعد التقييم',
  },
]

/** Right-to-left order, as shown in Figma. Swatch colours come from the spec. */
export const COLOR_OPTIONS: readonly {
  value: RequestColor
  label: string
  swatch: string
}[] = [
  { value: 'PURPLE', label: 'بنفسجي', swatch: '#3B1D55' },
  { value: 'YELLOW', label: 'أصفر', swatch: '#FFCC09' },
  { value: 'WHITE', label: 'أبيض', swatch: '#F2F4FA' },
]

export const MATERIAL_LABELS = Object.fromEntries(
  MATERIAL_OPTIONS.map((o) => [o.value, o.label]),
) as Record<RequestMaterial, string>

export const COLOR_LABELS = Object.fromEntries(
  COLOR_OPTIONS.map((o) => [o.value, o.label]),
) as Record<RequestColor, string>

export const REQUEST_SPECIFICATIONS_COPY = {
  materialHeading: 'شو بتحتاج قطعتك؟',
  colorHeading: 'اختار لونك',
  notice:
    'اختيارك مبدئي. ملاءمة المادة تعتمد على الاستخدام والحرارة والضغط، وتحتاج مراجعة فنية قبل التنفيذ. القطع الحرجة للسلامة قد لا تكون قابلة للتصنيع.',
} as const
