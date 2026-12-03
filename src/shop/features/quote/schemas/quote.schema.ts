import { z } from 'zod'
import { PHONE_ERROR, isSyrianPhone } from '@/shop/shared/lib/validation'

export const photosSchema = z.object({
  photos: z.array(z.string()).min(1, 'أضف صورة واحدة على الأقل للقطعة'),
})

export type PhotosValues = z.infer<typeof photosSchema>

export const measurementsSchema = z.object({
  width: z.string().min(1, 'أدخل العرض').regex(/^\d+(\.\d+)?$/, 'أدخل رقماً صحيحاً'),
  height: z.string().min(1, 'أدخل الطول').regex(/^\d+(\.\d+)?$/, 'أدخل رقماً صحيحاً'),
  depth: z.string().min(1, 'أدخل العمق').regex(/^\d+(\.\d+)?$/, 'أدخل رقماً صحيحاً'),
  unit: z.enum(['مم', 'سم']),
})

export type MeasurementsValues = z.infer<typeof measurementsSchema>

export const usageSchema = z.object({
  usage: z.string().min(3, 'اذكر نوع الجهاز أو الاستخدام'),
  notes: z.string().max(500, 'الملاحظات لا تتجاوز 500 حرف').optional(),
})

export type UsageValues = z.infer<typeof usageSchema>

export const contactSchema = z.object({
  name: z.string().min(2, 'أدخل اسمك'),
  phone: z.string().refine(isSyrianPhone, PHONE_ERROR),
  brand: z.string().min(1, 'أدخل البراند'),
  model: z.string().min(1, 'أدخل موديل الجهاز'),
})

export type ContactValues = z.infer<typeof contactSchema>
