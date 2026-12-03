/** Checkout copy. */
export const CHECKOUT_COPY = {
  heading: 'آخر التفاصيل، وبنبدأ.',
  intro: 'راجع عنوانك واختار طريقة الدفع المناسبة إلك.',
  address: {
    title: 'عنوان التوصيل',
    fullName: 'الاسم الكامل',
    phone: 'رقم الهاتف المؤكد',
    city: 'المدينة',
    district: 'الحي',
    street: 'الشارع ورقم المبنى',
    notes: 'تفاصيل إضافية · اختياري',
  },
  payment: {
    title: 'طريقة الدفع',
    cardNumber: 'رقم البطاقة',
    expiry: 'تاريخ الانتهاء',
    cvv: 'رمز الأمان',
    cashNote:
      'الدفع عند الاستلام متاح ضمن الخيارات الموضّحة. يبدأ تنفيذ الطلب وفق تأكيد طريقة الدفع المختارة.',
  },
  terms: 'أوافق على شروط الخدمة وسياسة الإرجاع، وراجعت مواصفات وملاءمة القطعة.',
  summary: {
    title: 'ملخص الطلب',
    subtitle: 'طلب مخصص',
    confirm: 'تأكيد الطلب',
  },
} as const

export const PAYMENT_METHODS = [
  { id: 'card', label: 'بطاقة بنكية' },
  { id: 'transfer', label: 'تحويل بنكي' },
  { id: 'cash', label: 'عند الاستلام' },
] as const

export type PaymentMethodId = (typeof PAYMENT_METHODS)[number]['id']
