import type { CustomRequestType } from '../types/custom-request.types'

/** Copy of the Review stage (Figma screen 05). */
export const REQUEST_REVIEW_COPY = {
  intro: 'ما بدها خبرة. بدها فكرة.',
  heading: 'خلّينا نصنعها سوا.',
  localOnly: 'تجربة محلية فقط: لا تُرسل صورك أو بياناتك إلى فريق إنتاج.',
  cardTitle: 'نتأكد من التفاصيل؟',
  imageAlt: 'صورة القطعة التي رفعتها',
  requestType: 'نوع الطلب',
  dimensions: 'الأبعاد (طول × عرض × ارتفاع)',
  material: 'المادة',
  color: 'اللون',
  notes: 'ملاحظاتك',
  noNotes: 'لا توجد ملاحظات',
  notProvided: 'غير محدد',
  priceNote: 'تقدير السعر: غير متاح قبل المراجعة الفنية، ولن يتم احتساب أي رسوم.',
  durationNote:
    'مدة توضيحية غير ملزمة: 3–7 أيام عمل بعد اعتماد التصميم. ليست موعد إنتاج فعلياً.',
  privacyNote: 'المتابعة تحفظ ملخصاً على جهازك فقط، دون إرسال الصور أو إنشاء طلب إنتاج.',
  previous: 'الخطوة السابقة',
  save: 'احفظ الطلب التجريبي',
  saveFailed: 'تعذّر الحفظ على هذا الجهاز. حاول مرة أخرى.',
  progressLabel: 'مراحل الطلب',
} as const

/** The five stages shown by the Review screen (request type is stage 1). */
export const REVIEW_PROGRESS_STEPS = [
  'نوع الطلب',
  'الصور',
  'القياسات',
  'المادة واللون',
  'المراجعة',
] as const

export const REQUEST_TYPE_LABELS: Record<CustomRequestType, string> = {
  BROKEN_PART: 'عندي قطعة مكسورة',
  FROM_IMAGE: 'أريد قطعة من صورة',
}
