/** Arabic-Indic digits (٠٩٤٤…) → western digits, so users can type in either. */
export const toWesternDigits = (value: string) =>
  value.replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))

/** Syrian mobile: 09xxxxxxxx, +9639xxxxxxxx or 009639xxxxxxxx. */
const SY_PHONE_RE = /^(?:\+963|00963|0)?9\d{8}$/

export const isSyrianPhone = (value: string) => SY_PHONE_RE.test(toWesternDigits(value).replace(/\s/g, ''))

export const PHONE_ERROR = 'أدخل رقم جوال سوري صحيح (مثال: 0944123456)'
