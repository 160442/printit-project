import type { UsageCondition } from '../types/custom-request-flow.types'
import type { RequestColorOption } from '../types/request-specifications.types'

/** Order and labels follow Figma screen 04 (node 2:14). */
export const USAGE_CONDITION_OPTIONS: readonly {
  value: UsageCondition
  label: string
}[] = [
  { value: 'FOOD_CONTACT', label: 'ملامسة الطعام' },
  { value: 'WATER_HUMIDITY', label: 'ماء أو رطوبة' },
  { value: 'PRESSURE', label: 'ضغط متكرر' },
  { value: 'HEAT', label: 'حرارة عالية' },
]

/**
 * Default colour choices. The backend has no colour list for custom requests
 * (`colorPreference` travels as free text inside the request description), so
 * these are UI options only; a parent can override them via `colorOptions`.
 */
export const DEFAULT_REQUEST_COLOR_OPTIONS: readonly RequestColorOption[] = [
  { value: 'أسود', label: 'أسود' },
  { value: 'أبيض', label: 'أبيض' },
  { value: 'رمادي', label: 'رمادي' },
  { value: 'كحلي', label: 'كحلي' },
  { value: 'أزرق', label: 'أزرق' },
  { value: 'أحمر', label: 'أحمر' },
  { value: 'أخضر', label: 'أخضر' },
  { value: 'أصفر', label: 'أصفر' },
]

/** Steps of the request stepper as shown in Figma (Stage 4 = step 3). */
export const REQUEST_PROGRESS_STEPS = [
  'صور القطعة',
  'القياسات',
  'الاستخدام والخامة',
  'مراجعة وإرسال',
] as const

export const REQUEST_SPECIFICATIONS_COPY = {
  heading: 'خامة تناسب وظيفة القطعة.',
  usageLabel: 'كيف تُستخدم القطعة؟',
  usagePlaceholder: 'مقبض خارجي لفتح باب الغسالة. لا يلامس الماء الساخن مباشرة.',
  conditionsLabel: 'هل تتعرّض القطعة لأي مما يلي؟',
  colorLabel: 'اللون المفضّل',
  colorPlaceholder: 'اختر اللون',
  quantityLabel: 'الكمية',
  quantityUnit: 'قطعة',
  materialTitle: 'الخامة المقترحة',
  materialStatus: 'اختيار مبدئي',
  materialDescription:
    'خامة مناسبة للعديد من القطع المنزلية. نؤكد الملاءمة بعد مراجعة الأحمال والحرارة وطبيعة الاستخدام.',
  materialPending:
    'سنقترح الخامة المناسبة بعد مراجعة طلبك. نؤكد الملاءمة بعد مراجعة الأحمال والحرارة وطبيعة الاستخدام.',
  safetyTitle: 'السلامة أولًا.',
  safetyMessage:
    'لا نعتمد طلبات قطع الأمان أو الأجزاء التي لا تتحملها الخامة. اختيار اللون أو المادة لا يُعد اعتمادًا فنيًا.',
  previous: 'السابق',
  next: 'التالي: مراجعة الطلب',
  progressLabel: 'مراحل الطلب',
  quantityError: 'الكمية يجب أن تكون بين 1 و100.',
  conditionsError: 'اختيار ظروف الاستخدام غير صالح.',
  usageError: 'وصف الاستخدام غير صالح.',
  colorError: 'اللون المختار غير صالح.',
} as const
