import type { MeasurementUnit } from '../utils/request-measurements.utils'

/** Copy of the Measurements stage (Figma screen 03). */
export const REQUEST_MEASUREMENTS_COPY = {
  heading: 'كل ملّيمتر بيعمل فرق.',
  unitLabel: 'وحدة القياس',
  length: 'الطول',
  width: 'العرض',
  height: 'الارتفاع',
  notesLabel: 'قياسات إضافية ووصف الاستخدام',
  notesPlaceholder: 'المسافة بين البراغي، الحرارة، الضغط، أو أي تفاصيل مهمة...',
  guideLineOne: '↔ الطول من طرف لطرف · ↕ الارتفاع',
  guideLineTwo: 'العرض: العمق من الأمام للخلف',
  guideAlt: 'رسم توضيحي لأبعاد القطعة: الطول والعرض والارتفاع',
} as const

export const MEASUREMENT_UNIT_OPTIONS: readonly {
  value: MeasurementUnit
  label: string
}[] = [
  { value: 'mm', label: 'ملّيمتر (mm)' },
  { value: 'cm', label: 'سنتيمتر (cm)' },
]

/** Shared validation alert; the limit is the backend's, shown in the chosen unit. */
export const measurementsAlertMessage = (limit: number) =>
  `أدخل ثلاثة قياسات موجبة لا تزيد عن ${limit}.`
