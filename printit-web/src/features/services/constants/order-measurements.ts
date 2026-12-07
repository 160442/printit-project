import type { MeasurementUnit } from '../utils/order-measurements.utils'

export const ORDER_MEASUREMENTS_COPY = {
  heading: 'كل ملّيمتر بيعمل فرق.',
  unitLabel: 'وحدة القياس',
  length: 'الطول',
  width: 'العرض',
  height: 'الارتفاع',
  notesLabel: 'شرح اضافي او قياسات اضافية للقطعة ووصف الاستخدام',
  notesPlaceholder: 'المسافة بين البراغي، الحرارة، الضغط، أو أي تفاصيل مهمة...',
  guideAlt: 'رسم توضيحي لأبعاد القطعة',
} as const

export const MEASUREMENT_UNIT_OPTIONS: readonly { value: MeasurementUnit; label: string }[] = [
  { value: 'mm', label: 'ملّيمتر (mm)' },
  { value: 'cm', label: 'سنتيمتر (cm)' },
]

const UNIT_WORD: Record<MeasurementUnit, string> = { mm: 'بالميلي متر', cm: 'بالسنتيمتر' }

export const measurementPlaceholder = (label: string, unit: MeasurementUnit) =>
  `${label} ${UNIT_WORD[unit]}`

export const measurementsAlertMessage = (limit: number, unit: MeasurementUnit) =>
  `أدخل الطول والعرض والارتفاع بقيم موجبة لا تزيد عن ${limit} ${unit}.`
