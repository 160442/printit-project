/** Copy and timeline steps of the order tracking page. */
export const TRACKING_COPY = {
  heading: 'قطعتك عم تاخد شكلها.',
  timelineTitle: 'من الفكرة لبابك.',
  help: 'مساعدة بالطلب',
  paid: 'المبلغ المدفوع',
  footnote: 'التصنيع: 3 أيام عمل بعد الدفع. التوصيل: 2–3 أيام عمل بعد التصنيع. المواعيد تقديرية.',
  cancelled: 'تم إلغاء الطلب',
  stateLabel: { done: 'مكتمل', current: 'قيد التنفيذ', upcoming: 'قادم' },
  paidState: { paid: 'مدفوع', unpaid: 'غير مدفوع' },
} as const

/** Timeline steps, in the same order as `TRACKING_STAGES` of the API layer. */
export const TRACKING_STEPS = [
  { key: 'design', title: 'مرحلة التصميم', text: 'نجهّز ملف الطباعة وفق المعاينة المعتمدة. لا يوجد إجراء مطلوب منك.' },
  { key: 'printing', title: 'الطباعة', text: 'منطبع القطعة حسب المقاس والمادة المعتمدين.' },
  { key: 'packing', title: 'التجهيز', text: 'نفحص الأبعاد وجودة الطباعة ونجهّز التغليف.' },
  { key: 'shipping', title: 'الشحن', text: 'بيظهر رقم التتبع عند تسليم الشحنة لشركة التوصيل.' },
  { key: 'delivered', title: 'تم التسليم', text: 'بعد الاستلام فيك تقيّم الطلب وتطلب القطعة مرة تانية.' },
] as const

export const DEMO_TRACKED_ORDER = {
  number: 'PN-1042',
  subtitle: 'طلب مخصص · تم تأكيد الدفع · ',
  product: {
    title: 'مقبض باب غسالة',
    specs: ['كحلي · قطعة واحدة · PETG', '120 × 32 × 24 مم', 'نقاط التثبيت: 100 مم'],
    imageAlt: 'مقبض باب غسالة مطبوع باللون الكحلي',
  },
  paid: '80 ر.س',
  address: ['أحمد محمد', 'دمشق · المزة', 'شارع العليا · مبنى 12'],
  /** Index of the step in progress. */
  currentStep: 0,
  steps: [
    { title: 'مرحلة التصميم', text: 'نجهّز ملف الطباعة وفق المعاينة المعتمدة. لا يوجد إجراء مطلوب منك.' },
    { title: 'الطباعة', text: 'منطبع القطعة حسب المقاس والمادة المعتمدين.' },
    { title: 'التجهيز', text: 'نفحص الأبعاد وجودة الطباعة ونجهّز التغليف.' },
    { title: 'الشحن', text: 'بيظهر رقم التتبع عند تسليم الشحنة لشركة التوصيل.' },
    { title: 'تم التسليم', text: 'بعد الاستلام فيك تقيّم الطلب وتطلب القطعة مرة تانية.' },
  ],
} as const
