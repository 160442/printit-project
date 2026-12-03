/** Stages of the new-order flow, in order. Stage 1 (order type) lives on the services page. */
export const ORDER_STEPS = [
  'images',
  'measurements',
  'material',
  'review',
  'confirmation',
] as const

export type OrderStepId = (typeof ORDER_STEPS)[number]

/** Labels of the five-step progress indicator (order type is step 1). */
export const ORDER_PROGRESS_LABELS = [
  'نوع الطلب',
  'الصور',
  'القياسات',
  'المادة واللون',
  'المراجعة',
] as const

/** Position of each flow stage inside the progress indicator. */
export const ORDER_STEP_NUMBER: Record<Exclude<OrderStepId, 'confirmation'>, number> = {
  images: 2,
  measurements: 3,
  material: 4,
  review: 5,
}

export const ORDER_FLOW_COPY = {
  heading: 'خلّينا نصنعها سوا.',
  intro: 'ما بدها خبرة. بدها فكرة.',
  progressLabel: 'مراحل الطلب',
  previous: 'الخطوة السابقة',
  next: 'التالي',
  submit: 'ارسال الطلب',
} as const
